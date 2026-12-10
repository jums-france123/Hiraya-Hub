export const config = { runtime: "edge" };

const MAX_IMAGES = 3;
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set([
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif"
]);

function jsonResponse(status, payload) {
    return new Response(JSON.stringify(payload), {
        status,
        headers: { "Content-Type": "application/json" }
    });
}

export default async function handler(request) {
    if (request.method !== "POST") {
        return jsonResponse(405, { error: "Method not allowed." });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    const to = process.env.CONTACT_TO_EMAIL || "hiraya.hub.101@gmail.com";

    if (!apiKey || !from) {
        return jsonResponse(500, {
            error: "Contact email is not configured. Please try again later."
        });
    }

    try {
        const form = await request.formData();
        const subject = String(form.get("subject") || "").trim();
        const message = String(form.get("message") || "").trim();
        const submittedAt = String(form.get("date") || new Date().toISOString());
        const expectedImageCount = Number(form.get("imageCount") || 0);
        if (!Number.isInteger(expectedImageCount) || expectedImageCount < 0 || expectedImageCount > MAX_IMAGES) {
            return jsonResponse(400, { error: "Invalid image attachment count." });
        }

        // Read each upload from its own indexed multipart field. This avoids
        // repeated-field handling differences between browser and server runtimes.
        const images = [];
        for (let index = 0; index < MAX_IMAGES; index += 1) {
            const image = form.get(`image_${index}`);
            if (image && typeof image.arrayBuffer === "function" && image.size > 0) {
                images.push(image);
            }
        }

        if (images.length !== expectedImageCount) {
            return jsonResponse(400, {
                error: "Not all selected images reached the server. Please reselect the images and try again."
            });
        }

        if (!subject || !message) {
            return jsonResponse(400, { error: "Subject and message are required." });
        }

        if (subject.length > 160 || message.length > 10000) {
            return jsonResponse(400, { error: "Your subject or message is too long." });
        }

        if (images.length > MAX_IMAGES) {
            return jsonResponse(400, { error: "You can attach up to three images." });
        }

        const attachments = [];
        for (const image of images) {
            if (!ALLOWED_IMAGE_TYPES.has(image.type)) {
                return jsonResponse(400, { error: "Use JPG, PNG, WEBP, or GIF images only." });
            }
            if (image.size <= 0 || image.size > MAX_IMAGE_SIZE) {
                return jsonResponse(400, { error: "Each image must be smaller than 5 MB." });
            }

            const bytes = new Uint8Array(await image.arrayBuffer());
            let binary = "";
            for (let offset = 0; offset < bytes.length; offset += 0x8000) {
                binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
            }

            attachments.push({
                filename: image.name || "contact-image",
                content: btoa(binary)
            });
        }

        const email = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                from,
                to: [to],
                subject: `Hiraya Hub Contact: ${subject}`,
                text: [
                    `Subject: ${subject}`,
                    `Submitted: ${submittedAt}`,
                    "",
                    "Message:",
                    message,
                    "",
                    `Attached images: ${attachments.length}`
                ].join("\n"),
                attachments
            })
        });

        if (!email.ok) {
            const details = await email.text();
            console.error("Resend delivery failed:", {
                status: email.status,
                details
            });

            // Give a useful next step without exposing provider response details
            // or credentials to the browser.
            const error = email.status === 401 || email.status === 403
                ? "The email service rejected its credentials or sender. Check RESEND_API_KEY and make sure RESEND_FROM_EMAIL is verified in Resend."
                : email.status === 422
                    ? "The email service rejected the sender or message. Check that RESEND_FROM_EMAIL is a verified sender and that the recipient is permitted by your Resend account."
                    : "The email service could not deliver your message right now. Please try again later.";

            return jsonResponse(502, { error });
        }

        return jsonResponse(200, { success: true });
    } catch (error) {
        console.error("Contact endpoint error:", error);
        return jsonResponse(500, { error: "Unable to process your message right now." });
    }
}
