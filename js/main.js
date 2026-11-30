import navbar, {
    initializeNavbar
} from "../components/navbar.js";

import sidebar, {
    initializeSidebar
} from "../components/sidebar.js";

import { renderPage } from "./router.js";

document.addEventListener(
    "DOMContentLoaded",
    () => {

        // Load Navbar
        document.getElementById("navbar").innerHTML =
            navbar();

        // Load Sidebar
        document.getElementById("sidebar").innerHTML =
            sidebar();

        // Activate Events
        initializeNavbar();
        initializeSidebar();

        // Render Current Page
        renderPage();

    }
);