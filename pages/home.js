import {
    sendContactMessage
}
from "../services/contact.js";

export default function HomePage() {

    setTimeout(() => {

        initializeUploads();

        initializeContactForm();

    }, 0);

    document.body.classList.add(
        "home-theme"
    );

    requestAnimationFrame(() => {
        document.body.classList.add("home-theme");
    });    

    return `
        <div class="home-page">

            <div class="home-transition"></div>

            <div class="home-container">

                <!-- HERO -->
                <section class="hero">

                    <div class="hero-text">

                        <h1>
                            Welcome to Hiraya Hub
                        </h1>

                        <h2>
                            Your Educational Hub
                        </h2>

                    </div>

                    <div class="hero-logo">

                        <img
                            src="./assets/images/Logo.png"
                            alt="Hiraya Logo"
                        >

                    </div>

                </section>

                <hr id="section-divider">

                <!-- PURPOSE -->
                <section
                    id="purpose"
                    class="section"
                >

                    <h2>
                        What is the purpose of our Website?
                    </h2>

                    <p>
                        We found out that students these
                        days often are not able to cope
                        up with their lessons.
                        So we made this website to
                        explain everything in simpler
                        terms. We'll do our best to
                        explain it as simple as we can.
                    </p>

                </section>

                <hr id="section-divider">

                <!-- ABOUT -->
                <section
                    id="about-us"
                    class="section"
                >

                    <h2>
                        About Us
                    </h2>

                    <p>
                        We are a 1st Year BS in
                        Information Technology
                        Student from Quezon City
                        University. This website
                        is one of our requirement
                        for our subject
                        Introduction to Computing
                        to complete our Finals.
                    </p>

                    <div class="team-grid">

                        ${memberCard(
                            "Prince John M. Ello",
                            "UI Designer",
                            "./assets/images/prince-john.jpeg"
                        )}

                        ${memberCard(
                            "Francis Paul Jumawan",
                            "Project Manager",
                            "./assets/images/Francis.jpg"
                        )}

                        ${memberCard(
                            "Clarence John Y. Roque",
                            "Researcher",
                            "./assets/images/clarence.png"
                        )}

                        ${memberCard(
                            "John Brian Conadera",
                            "Back End Developer",
                            "./assets/images/john-brian.png"
                        )}

                        ${memberCard(
                            "Christian Conchada",
                            "Researcher",
                            "./assets/images/christian.jpg"
                        )}

                        ${memberCard(
                            "Julius H. Pasamba",
                            "UX Designer",
                            "./assets/images/julius.jpg"
                        )}

                    </div>

                </section>

                <hr id="section-divider">

                <!-- CONTACT -->
                <section
                    id="contact-us"
                    class="section"
                >

                    <h2>
                        Contact Us
                    </h2>

                    <p>
                        Experienced a bug,
                        misinformation,
                        or have feedback?
                        Send us a message.
                    </p>

                    <div class="contact-grid">

                        <!-- RIGHT SIDE -->
                        <div class="contact-info">

                            <div class="contact-item">

                                <p>
                                    <i class="fa-solid fa-envelope contact-icon"></i>

                                    <span>
                                        hiraya.hub.101@gmail.com
                                    </span>
                                </p>
                            </div>

                            <div class="contact-item">
                                <p>
                                    <i class="fa-brands fa-facebook contact-icon"></i> 

                                    <span>
                                        Hiraya Hub FB Page
                                    <span>
                                </p>

                            </div>
                        </div>

                        <div class="contact-divider"></div>

                        <!-- LEFT SIDE -->
                        <div class="contact-form">
                            <div class="upload-grid">

                                <label class="upload-box">

                                    <input
                                        type="file"
                                        accept="image/*"
                                        hidden
                                    >

                                    <span>
                                        Drop or Drag<br>
                                        image here
                                    </span>

                                </label>

                                <label class="upload-box">

                                    <input
                                        type="file"
                                        accept="image/*"
                                        hidden
                                    >

                                    <span>
                                        Drop or Drag<br>
                                        image here
                                    </span>

                                </label>

                                <label class="upload-box">

                                    <input
                                        type="file"
                                        accept="image/*"
                                        hidden
                                    >

                                    <span>
                                        Drop or Drag<br>
                                        image here
                                    </span>

                                </label>

                            </div>

                            <input
                                id="contact-subject"
                                type="text"
                                placeholder="Subject..."
                                class="contact-input"
                            >

                            <textarea
                                id="contact-message"
                                placeholder="What bug or misinformation do you want to report?"
                                class="contact-textarea"
                            ></textarea>

                            <!-- EmailJS attachment form. The visible upload slots
                                 transfer their selected files into this input. -->
                            <form id="contact-email-form" hidden>
                                <input type="hidden" name="subject">
                                <input type="hidden" name="message">
                                <input type="hidden" name="date">
                                <input
                                    type="file"
                                    name="contact_images"
                                    multiple
                                    accept="image/*"
                                >
                            </form>

                            <button
                                id="contact-submit"
                                type="button"
                                class="contact-btn"
                            >
                                Submit →
                            </button>

                        </div>

                    </div>

                </section>

            </div>
        </div>
    `;
}

function memberCard(
    name,
    role,
    imageSrc
) {

    return `
        <div class="member-card">

            <div class="member-image">

                <img
                    src="${imageSrc}"
                    alt="${name}"
                    class="member-photo"
                >

            </div>

            <h3 class="member-name">
                ${name}
            </h3>

            <p class="member-role">
                <b>${role}</b>
            </p>

        </div>
    `;
}

function initializeUploads() {

    // Prevent browser from opening files

    window.addEventListener(
        "dragover",
        (event) => {
            event.preventDefault();
        }
    );

    window.addEventListener(
        "drop",
        (event) => {
            event.preventDefault();
        }
    );

    document
        .querySelectorAll(".upload-box")
        .forEach(box => {

            // File picker support

            const input =
                box.querySelector(
                    "input[type='file']"
                );

            input.addEventListener(
                "change",
                () => {

                    const file =
                        input.files[0];

                    if (!file) return;

                    previewImage(
                        file,
                        box
                    );

                }
            );

            // Highlight when dragging

            box.addEventListener(
                "dragover",
                (event) => {

                    event.preventDefault();

                    box.classList.add(
                        "dragging"
                    );

                }
            );

            box.addEventListener(
                "dragleave",
                () => {

                    box.classList.remove(
                        "dragging"
                    );

                }
            );

            // Handle drop

            box.addEventListener(
                "drop",
                (event) => {

                    event.preventDefault();

                    box.classList.remove(
                        "dragging"
                    );

                    const file =
                        event
                        .dataTransfer
                        .files[0];

                    if (!file) return;

                    previewImage(
                        file,
                        box
                    );

                }
            );

        });

}

function previewImage(
    file,
    box
) {

    if (
        !file.type.startsWith(
            "image/"
        )
    ) {

        alert(
            "Please upload an image."
        );

        return;
    }

    const input =
        box.querySelector(
            "input[type='file']"
        );

    const reader =
        new FileReader();

    reader.onload =
        function(event){

            const image =
                document.createElement("img");

            image.src = event.target.result;
            image.alt = "Uploaded attachment preview";
            image.className = "upload-preview";

            const removeButton =
                document.createElement("button");

            removeButton.type = "button";
            removeButton.className = "upload-remove";
            removeButton.textContent = "Remove";
            removeButton.setAttribute(
                "aria-label",
                "Remove uploaded image"
            );

            removeButton.addEventListener(
                "click",
                (clickEvent) => {

                    // Prevent the label from reopening the file picker.
                    clickEvent.preventDefault();
                    clickEvent.stopPropagation();

                    input.value = "";

                    const placeholder =
                        document.createElement("span");

                    placeholder.innerHTML =
                        "Drop or Drag<br>image here";

                    box.replaceChildren(
                        input,
                        placeholder
                    );

                }
            );

            // Keep the original input so this slot remains reusable.
            box.replaceChildren(
                input,
                image,
                removeButton
            );

        };

    reader.onerror = () => {
        alert("Unable to preview this image. Please try another file.");
    };

    reader.readAsDataURL(
        file
    );

}

function initializeContactForm() {

    const submitBtn =
        document.getElementById(
            "contact-submit"
        );

    if (!submitBtn) return;

    submitBtn.addEventListener(
        "click",
        submitContactForm
    );

}

async function submitContactForm() {

    const subjectInput =
        document.getElementById("contact-subject");

    const messageInput =
        document.getElementById("contact-message");

    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    if (!subject || !message) {
        alert("Please complete all fields.");
        return;
    }

    const submitBtn =
        document.getElementById("contact-submit");

    const emailForm =
        document.getElementById("contact-email-form");

    const attachmentInput =
        emailForm.querySelector('input[name="contact_images"]');

    const selectedFiles = Array.from(
        document.querySelectorAll(".upload-box input[type='file']")
    )
        .map(input => input.files?.[0])
        .filter(Boolean);

    try {

        // Transfer the currently selected slot files into the
        // named multi-file input that EmailJS reads via sendForm().
        const transfer = new DataTransfer();

        selectedFiles.forEach(file => transfer.items.add(file));
        attachmentInput.files = transfer.files;

        emailForm.elements.subject.value = subject;
        emailForm.elements.message.value = message;
        emailForm.elements.date.value =
            new Date().toLocaleString();

        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        // Save the text feedback to Supabase.
        await sendContactMessage(subject, message);

        // EmailJS reads contact_images as a form file attachment.
        await emailjs.sendForm(
            "service_9kyynxh",
            "template_qmzvs8f",
            emailForm,
            "0nwjO4vkTRkyzezaR"
        );

        alert("Feedback submitted successfully!");

        subjectInput.value = "";
        messageInput.value = "";
        attachmentInput.value = "";

        // Clear only the upload previews after successful delivery.
        document.querySelectorAll(".upload-box").forEach(box => {
            const input = box.querySelector("input[type='file']");
            if (!input) return;

            input.value = "";

            const placeholder = document.createElement("span");
            placeholder.innerHTML = "Drop or Drag<br>image here";
            box.replaceChildren(input, placeholder);
        });

    } catch (error) {

        console.error(error);

        alert(
            "Failed to send feedback. Please try again. " +
            "If the error persists, check the EmailJS attachment template setup."
        );

    } finally {

        submitBtn.disabled = false;
        submitBtn.textContent = "Submit →";

    }

}
