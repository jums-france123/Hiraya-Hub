import { navigate } from "../js/router.js";
import { getCurrentUser } from "../services/auth.js";

export default function sidebar() {
    return `
        <div class="sidebar-content">

            <div class="sidebar-brand" aria-label="Hiraya Hub">
                <img src="./assets/images/Logo.png" alt="" class="sidebar-brand-logo">
                <span class="sidebar-brand-name">Hiraya</span>
            </div>

            <div class="sidebar-menu">

                <button
                    class="sidebar-link"
                    data-action="home">
                    <strong><i>Home</i></strong>
                </button>

                <button
                    class="sidebar-link"
                    data-action="purpose">
                    <strong><i>Purpose</i></strong>
                </button>

                <button
                    class="sidebar-link"
                    data-action="about">
                    <strong><i>About Us</i></strong>
                </button>

                <button
                    class="sidebar-link"
                    data-action="contact">
                    <strong><i>Contact Us</i></strong>
                </button>

            </div>

            <button
                id="sidebar-account-btn"
                class="login-btn"
                data-action="login">
                <strong><i>Log In →</i></strong>
            </button>

        </div>
    `;
}

export async function updateSidebarAuth() {

    const btn =
        document.getElementById(
            "sidebar-account-btn"
        );

    if (!btn) return;

    try {

        const user =
            await getCurrentUser();

        const navbarThemeButton = document.getElementById("navbar-theme-btn");
        if (navbarThemeButton) navbarThemeButton.hidden = Boolean(user);

        if (user) {

            btn.innerHTML =
                "<strong><i>Profile →</i></strong>";

            btn.dataset.action =
                "profile";

        } else {

            btn.innerHTML =
                "<strong><i>Log In →</i></strong>";

            btn.dataset.action =
                "login";
        }

    } catch (error) {

        console.log(
            "User logged out"
        );

        btn.innerHTML =
            "<strong><i>Log In →</i></strong>";

        btn.dataset.action =
            "login";
    }
}

export function initializeSidebar() {

    document
        .querySelectorAll("[data-action]")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const sidebar =
                        document.getElementById(
                            "sidebar"
                        );

                    sidebar?.classList.remove(
                        "active"
                    );

                    document.body.classList.remove(
                        "sidebar-open"
                    );

                    switch (
                        button.dataset.action
                    ) {

                        case "home":
                            navigate("/");
                            break;

                        case "purpose":
                            navigate("/");

                            setTimeout(() => {
                                document
                                    .getElementById(
                                        "purpose"
                                    )
                                    ?.scrollIntoView({
                                        behavior:
                                            "smooth"
                                    });
                            }, 100);

                            break;

                        case "about":
                            navigate("/");

                            setTimeout(() => {
                                document
                                    .getElementById(
                                        "about-us"
                                    )
                                    ?.scrollIntoView({
                                        behavior:
                                            "smooth"
                                    });
                            }, 100);

                            break;

                        case "contact":
                            navigate("/");

                            setTimeout(() => {
                                document
                                    .getElementById(
                                        "contact-us"
                                    )
                                    ?.scrollIntoView({
                                        behavior:
                                            "smooth"
                                    });
                            }, 100);

                            break;

                        case "login":
                            navigate("/login");
                            break;

                        case "profile":
                            navigate("/profile");
                            break;
                    }
                }
            );

        });
}