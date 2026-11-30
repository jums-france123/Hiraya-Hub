import navbar,
{
    initializeNavbar
}
from "../components/navbar.js";

import sidebar,
{
    initializeSidebar
}
from "../components/sidebar.js";

import { renderPage }
from "./router.js";

document.addEventListener(
    "DOMContentLoaded",
    () => {

        document.getElementById("navbar")
            .innerHTML = navbar();

        document.getElementById("sidebar")
            .innerHTML = sidebar();

        initializeNavbar();
        initializeSidebar();

        renderPage();

    }
);