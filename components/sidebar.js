import { navigate } from "../js/router.js";

export default function sidebar() {
    return `
        <div class="sidebar-content">

            <div>

                <div class="sidebar-header">

                    <img
                        src="./assets/images/Logo.png"
                        alt="Hiraya Logo"
                        class="sidebar-logo"
                    >

                    <span class="sidebar-brand">
                        Hiraya
                    </span>

                </div>

                <div class="sidebar-menu">

                    <button
                        class="sidebar-link"
                        data-action="home"
                    >
                        <strong><i>Home</i></strong>
                    </button>

                    <button
                        class="sidebar-link"
                        data-action="purpose"
                    >
                        <strong><i>Purpose</i></strong>
                    </button>

                    <button
                        class="sidebar-link"
                        data-action="about"
                    >
                        <strong><i>About Us</i></strong>
                    </button>

                    <button
                        class="sidebar-link"
                        data-action="contact"
                    >
                        <strong><i>Contact Us</i></strong>
                    </button>

                </div>

            </div>

            <button
                class="login-btn"
                data-action="login"
            >
                <strong><i>Log In →</i></strong>
            </button>

        </div>
    `;
}

export function initializeSidebar() {

    document
        .querySelectorAll("[data-action]")
        .forEach(button => {

            button.addEventListener("click", () => {

                const action =
                    button.dataset.action;

                switch (action) {

                    case "home":
                        navigate("/");
                        break;

                    case "purpose":
                        navigate("/");
                        setTimeout(() => {

                            document
                                .getElementById("purpose")
                                ?.scrollIntoView({
                                    behavior: "smooth"
                                });

                        }, 100);
                        break;

                    case "about":
                        navigate("/");
                        setTimeout(() => {

                            document
                                .getElementById("about-us")
                                ?.scrollIntoView({
                                    behavior: "smooth"
                                });

                        }, 100);
                        break;

                    case "contact":
                        navigate("/");
                        setTimeout(() => {

                            document
                                .getElementById("contact-us")
                                ?.scrollIntoView({
                                    behavior: "smooth"
                                });

                        }, 100);
                        break;

                    case "login":
                        navigate("/login");
                        break;

                }

                document
                    .getElementById("sidebar")
                    ?.classList.remove("active");

            });

        });

}