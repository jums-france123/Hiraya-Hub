import navbar,
{
    initializeNavbar
}
from "../components/navbar.js";

import sidebar,
{
    initializeSidebar,
    updateSidebarAuth
}
from "../components/sidebar.js";

import footer,
{
    initializeFooter
}
from "../components/footer.js";

import {
    initializeTheme,
    loadTheme
}
from "./theme.js";

import { renderPage }
from "./router.js";

import { supabase }
from "../services/supabase.js";

/* =========================
   AUTH STATE LISTENER
========================= */
supabase.auth.onAuthStateChange(
    async (event, session) => {

        console.log(
            "Auth Event:",
            event
        );

        console.log(
            "Session:",
            session
        );

        updateSidebarAuth();
    }
);

/* =========================
   INITIALIZE APP
========================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        // Navbar

        document
            .getElementById("navbar")
            .innerHTML =
            navbar();

        // Sidebar

        document
            .getElementById("sidebar")
            .innerHTML =
            sidebar();

        // Footer

        document
            .getElementById("footer")
            .innerHTML =
            footer();

        // Initialize Components

        initializeNavbar();

        initializeSidebar();

        initializeFooter();

        updateSidebarAuth();

        // Initialize Theme
        loadTheme();

        // Render Current Page

        renderPage();

        initializeTheme();

    }
);