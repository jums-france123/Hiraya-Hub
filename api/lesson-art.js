// Vercel serverless proxy for AI-generated lesson banner artwork.
// Configure POLLINATIONS_API_KEY in the Vercel project environment variables.
export default async function handler(req, res) {
    if (req.method !== "GET") {
        res.setHeader("Allow", "GET");
        return res.status(405).json({ error: "Method not allowed" });
    }

    const apiKey = process.env.POLLINATIONS_API_KEY;
    if (!apiKey) {
        return res.status(503).json({ error: "AI image generation is not configured." });
    }

    const prompt = typeof req.query.prompt === "string" ? req.query.prompt.trim() : "";
    if (!prompt || prompt.length > 1800) {
        return res.status(400).json({ error: "A lesson image prompt of up to 1800 characters is required." });
    }

    try {
        const imageUrl = new URL(`https://gen.pollinations.ai/image/${encodeURIComponent(prompt)}`);
        imageUrl.searchParams.set("model", "black-forest-labs/flux.1-schnell");
        imageUrl.searchParams.set("width", "1536");
        imageUrl.searchParams.set("height", "640");
        imageUrl.searchParams.set("nologo", "true");
        imageUrl.searchParams.set("safe", "true");

        const upstream = await fetch(imageUrl, {
            headers: { Authorization: `Bearer ${apiKey}` }
        });

        if (!upstream.ok) {
            return res.status(502).json({ error: "The image provider could not generate this lesson artwork." });
        }

        const contentType = upstream.headers.get("content-type") || "image/jpeg";
        if (!contentType.startsWith("image/")) {
            return res.status(502).json({ error: "The image provider returned an unsupported response." });
        }

        const bytes = Buffer.from(await upstream.arrayBuffer());
        res.setHeader("Content-Type", contentType);
        res.setHeader("Cache-Control", "public, s-maxage=604800, stale-while-revalidate=2592000");
        res.setHeader("X-Content-Type-Options", "nosniff");
        return res.status(200).send(bytes);
    } catch (error) {
        console.error("Lesson artwork generation failed:", error);
        return res.status(502).json({ error: "Lesson artwork generation failed." });
    }
}