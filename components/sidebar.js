import { navigate } from "../js/router.js";

export default function sidebar() {
    return `
        <div class="sidebar-content">

            <button
                class="sidebar-link"
                data-route="/login"
            >
                Login
            </button>

            <button
                class="sidebar-link"
                data-route="/profile"
            >
                Profile
            </button>

            <button
                class="sidebar-link"
                data-route="/settings"
            >
                Settings
            </button>

        </div>
    `;
}

export function initializeSidebar() {

    document
        .querySelectorAll(".sidebar-link")
        .forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    navigate(
                        link.dataset.route
                    );

                }
            );

        });

}