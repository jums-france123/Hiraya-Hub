export default function HomePage() {

    return `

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
                    We are a 1st Year BS in Information Technology Student from Quezon City University. This website is one of our requirement for our subject Introduction to Computing to complete our Finals.
                </p>

                <div class="team-grid">

                    ${memberCard(
                        "Prince John Ello",
                        "UI Designer"
                    )}

                    ${memberCard(
                        "Francis Paul Jumawan",
                        "Project Manager",
                        "./assets/images/Francis.jpg"
                    )}

                    ${memberCard(
                        "Clarence John Roque",
                        "Researcher"
                    )}

                    ${memberCard(
                        "John Brian Conadera",
                        "Back End Developer"
                    )}

                    ${memberCard(
                        "Christian Conchada",
                        "Researcher"
                    )}

                    ${memberCard(
                        "Juluis Pasamba",
                        "UX Designer"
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
                    misinformation, or
                    have feedback?
                    Send us a message.
                </p>

                <div class="contact-grid">

                    <div>

                        <p>
                            📧 hirayahub123@gmail.com
                        </p>

                        <p>
                            📘 Hiraya Hub FB Page
                        </p>

                    </div>

                    <div>

                        <input
                            type="text"
                            placeholder="Subject..."
                            class="contact-input"
                        >

                        <textarea
                            placeholder="What bug or misinformation do you want to report?"
                            class="contact-textarea"
                        ></textarea>

                        <button
                            class="contact-btn"
                        >
                            Submit
                        </button>

                    </div>

                </div>

            </section>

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
                ${role}
            </p>

        </div>
    `;

}