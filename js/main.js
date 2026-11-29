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

    // Home Button
    const homeBtn =
        document.getElementById("home-btn");

    if (homeBtn) {

        homeBtn.addEventListener(
            "click",
            () => navigate("/")
        );

    }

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

                sidebar.classList.toggle(
                    "active"
                );

            }
        );

    }

    // Search Elements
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

                // First click opens search
                if (
                    !searchInput.classList.contains(
                        "active"
                    )
                ) {

                    searchInput.classList.add(
                        "active"
                    );

                    searchInput.focus();

                    return;

                }

                performSearch();

            }
        );

        searchInput.addEventListener(
            "keydown",
            (e) => {

                if (
                    e.key === "Enter"
                ) {

                    performSearch();

                }

            }
        );

    }

}