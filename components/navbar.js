import { navigate } from "../js/router.js";

export default function navbar() {
    return `
        <nav class="navbar">

            <div class="brand-container">

                <img
                    src="./assets/images/Logo.png"
                    alt="Hiraya Logo"
                    class="logo"
                    id="sidebar-toggle"
                >

                <span
                    class="brand-name"
                    id="home-link"
                >
                    Hiraya
                </span>

            </div>

            <div class="nav-links">

                <!-- Science -->
                <div class="dropdown">

                    <button class="nav-btn" type="button" aria-expanded="false">
                        Science ⮯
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

                <!-- Mathematics -->
                <div class="dropdown">

                    <button class="nav-btn">
                        Mathematics ⮯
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
                        Web Dev ⮯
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

                <button
                    id="navbar-theme-btn"
                    class="navbar-theme-btn"
                    type="button"
                    aria-label="Switch to dark mode"
                    aria-pressed="false"
                    title="Toggle dark mode"
                    hidden
                >
                    <i class="fa-solid fa-moon" aria-hidden="true"></i>
                </button>

            </div>

        </nav>
    `;
}

function playBiologyTransition() {

    const overlay =
        document.createElement("div");

    overlay.className =
        "biology-route-transition";

    document.body.appendChild(
        overlay
    );

    setTimeout(() => {

        overlay.remove();

    }, 900);
}

function playHomeTransition() {

    const overlay =
        document.createElement("div");

    overlay.className =
        "home-route-transition";

    document.body.appendChild(
        overlay
    );

    setTimeout(() => {

        overlay.remove();

    }, 800);
}


export function initializeNavbar() {

    const closeSidebar = () => {

        const sidebar =
            document.getElementById("sidebar");

        if (sidebar) {

            sidebar.classList.remove(
                "active"
            );

        }

        document.body.classList.remove(
            "sidebar-open"
        );

    };

    // Mobile dropdowns use tap controls instead of hover-only behavior.
    const dropdowns = Array.from(document.querySelectorAll(".nav-links .dropdown"));
    const closeDropdowns = (except = null) => {
        dropdowns.forEach(dropdown => {
            if (dropdown === except) return;
            dropdown.classList.remove("open");
            dropdown.querySelector(".nav-btn")?.setAttribute("aria-expanded", "false");
        });
    };

    dropdowns.forEach(dropdown => {
        const button = dropdown.querySelector(".nav-btn");
        if (!button) return;
        button.addEventListener("click", event => {
            if (!window.matchMedia("(max-width: 600px)").matches) return;
            event.preventDefault();
            const shouldOpen = !dropdown.classList.contains("open");
            closeDropdowns(dropdown);
            dropdown.classList.toggle("open", shouldOpen);
            button.setAttribute("aria-expanded", String(shouldOpen));
        });
    });

    document.addEventListener("click", event => {
        if (!event.target.closest(".nav-links .dropdown")) closeDropdowns();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeDropdowns();
    });

    // Home
    const homeLink =
        document.getElementById(
            "home-link"
        );

    if (homeLink) {

        homeLink.addEventListener(
            "click",
            () => {
            
                closeSidebar();
            
                playHomeTransition();
            
                setTimeout(() => {
                
                    document.body.classList.remove(
                        "biology-theme"
                    );
                
                    navigate("/");
                
                }, 300);
            
            }
        );

    // Sidebar Toggle
    const sidebarToggle =
        document.getElementById(
            "sidebar-toggle"
        );

    if (sidebarToggle) {

        sidebarToggle.addEventListener(
            "click",
            () => {

                const sidebar =
                    document.getElementById(
                        "sidebar"
                    );

                if (sidebar) {

                    sidebar.classList.toggle(
                        "active"
                    );

                    document.body.classList.toggle(
                        "sidebar-open"
                    );

                }

            }
        );

    }

    // Navigation Links

    document
    .querySelectorAll("[data-route]")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                const route =
                    link.dataset.route;

                closeSidebar();

                if (
                    route === "/biology"
                ) {

                    playBiologyTransition();

                    setTimeout(() => {

                        document.body.classList.add(
                            "biology-theme"
                        );

                        navigate(route);

                    }, 300);

                } else if (
                    route === "/"
                ) {

                    playHomeTransition();

                    setTimeout(() => {

                        document.body.classList.remove(
                            "biology-theme"
                        );

                        navigate("/");

                    }, 300);

                } else {

                    document.body.classList.remove(
                        "biology-theme"
                    );

                    navigate(route);
                }
            }
        );
    });

    // Search
    const searchBtn =
        document.getElementById(
            "search-btn"
        );

    const searchInput =
        document.getElementById(
            "search-input"
        );

    if (searchBtn && searchInput) {

        searchBtn.addEventListener(
            "click",
            () => {

                if (
                    !searchInput.classList.contains(
                        "active"
                    )
                ) {

                    searchInput.classList.add(
                        "active"
                    );
                    searchBtn.setAttribute("aria-expanded", "true");
                    searchInput.focus();

                    return;

                }

                performSearch();

            }
        );

        searchInput.addEventListener(
            "keydown",
            (event) => {
                if (event.key === "Enter") performSearch();
                if (event.key === "Escape") {
                    searchInput.value = "";
                    searchInput.classList.remove("active");
                    searchBtn.setAttribute("aria-expanded", "false");
                    searchBtn.focus();
                }
            }
        );

        searchBtn.setAttribute("aria-label", "Search");
        searchBtn.setAttribute("aria-expanded", "false");

        document.addEventListener("click", event => {
            if (!event.target.closest(".search-container")) {
                searchInput.classList.remove("active");
                searchBtn.setAttribute("aria-expanded", "false");
            }
        });

    }

    // Scroll Effect
    window.addEventListener(
        "scroll",
        () => {

            const navbar =
                document.querySelector(
                    ".navbar"
                );

            if (!navbar) return;

            if (
                window.scrollY > 50
            ) {

                navbar.classList.add(
                    "navbar-scrolled"
                );

            } else {

                navbar.classList.remove(
                    "navbar-scrolled"
                );

            }

        }
    );

}

function performSearch() {

    const searchInput =
        document.getElementById(
            "search-input"
        );

    if (!searchInput) return;

    const query =
        searchInput.value
            .trim()
            .toLowerCase();

    const pages = {

        biology:
            "/biology",

        "earth science":
            "/earth-science",

        astronomy:
            "/astronomy",

        algebra:
            "/algebra",

        geometry:
            "/geometry",

        statistics:
            "/statistics",

        html:
            "/html",

        css:
            "/css",

        javascript:
            "/javascript"

    };

    const route =
        pages[query];

    // Collapse the search field after every submitted search, including
    // searches that do not match a subject route.
    searchInput.classList.remove("active");
    document.getElementById("search-btn")?.setAttribute("aria-expanded", "false");

    if (route) {

        const sidebar =
            document.getElementById(
                "sidebar"
            );

        if (sidebar) {

            sidebar.classList.remove(
                "active"
            );

        }

        document.body.classList.remove(
            "sidebar-open"
        );

        navigate(route);

    }

}}