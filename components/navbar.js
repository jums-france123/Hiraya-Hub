import { navigate } from "../js/router.js";

export default function navbar() {
    return `
        <nav class="navbar">

            <!-- Logo -->
            <div class="brand-container">

                <img
                    src="./assets/images/Logo.png"
                    alt="Hiraya Logo"
                    class="logo"
                    id="sidebar-toggle"
                >

                <span class="brand-name">
                    Hiraya
                </span>

            </div>

            <!-- Navigation -->
            <div class="nav-links">

                <!-- Science -->
                <div class="dropdown">

                    <button class="nav-btn">
                        Science
                        <span class="arrow">∨</span>
                    </button>

                    <div class="dropdown-content">

                        <a data-route="/biology">
                            Biology
                        </a>

                        <a data-route="/earth-science">
                            Earth Science
                        </a>

                        <a data-route="/astronomy">
                            Astronomy
                        </a>

                    </div>

                </div>

                <!-- Math -->
                <div class="dropdown">

                    <button class="nav-btn">
                        Math
                        <span class="arrow">∨</span>
                    </button>

                    <div class="dropdown-content">

                        <a data-route="/algebra">
                            Algebra
                        </a>

                        <a data-route="/geometry">
                            Geometry
                        </a>

                        <a data-route="/statistics">
                            Statistics
                        </a>

                    </div>

                </div>

                <!-- Web Dev -->
                <div class="dropdown">

                    <button class="nav-btn">
                        Web Dev
                        <span class="arrow">∨</span>
                    </button>

                    <div class="dropdown-content">

                        <a data-route="/html">
                            HTML
                        </a>

                        <a data-route="/css">
                            CSS
                        </a>

                        <a data-route="/javascript">
                            JavaScript
                        </a>

                    </div>

                </div>

            </div>

            <!-- Search -->
            <div class="search-container">

                <input
                    type="text"
                    id="search-input"
                    class="search-input"
                    placeholder="Search..."
                >

                <button
                    id="search-btn"
                    class="search-btn"
                >
                    <i class="fa-solid fa-magnifying-glass"></i>
                </button>

            </div>

        </nav>
    `;
}

export function initializeNavbar() {

    // Navigation Links
    document
        .querySelectorAll("[data-route]")
        .forEach(link => {

            link.addEventListener("click", () => {

                navigate(
                    link.dataset.route
                );

            });

        });

    // Search Animation
    const searchBtn =
        document.getElementById("search-btn");

    const searchInput =
        document.getElementById("search-input");

    searchBtn.addEventListener("click", () => {

        if (
            !searchInput.classList.contains("active")
        ) {

            searchInput.classList.add("active");

            searchInput.focus();

            return;
        }

        performSearch();

    });

    searchInput.addEventListener(
        "keydown",
        (e) => {

            if (e.key === "Enter") {
                performSearch();
            }

        }
    );
}

function performSearch() {

    const query =
        document
            .getElementById("search-input")
            .value
            .trim()
            .toLowerCase();

    const pages = {

        biology: "/biology",
        "earth science": "/earth-science",
        astronomy: "/astronomy",

        algebra: "/algebra",
        geometry: "/geometry",
        statistics: "/statistics",

        html: "/html",
        css: "/css",
        javascript: "/javascript"

    };

    const route = pages[query];

    if (route) {

        navigate(route);

    } else {

        alert(
            "No subject found."
        );

    }

}