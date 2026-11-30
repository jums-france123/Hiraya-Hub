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

import footer,
{
    initializeFooter
}
from "../components/footer.js";

import { renderPage }
from "./router.js";

import { supabase }
from "../services/supabase.js";

/* =========================
   AUTH STATE LISTENER
========================= */

supabase.auth.onAuthStateChange(
    (event, session) => {

        console.log(
            "Auth Event:",
            event
        );

        console.log(
            "Session:",
            session
        );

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

        // Render Current Page

        renderPage();

    }
);