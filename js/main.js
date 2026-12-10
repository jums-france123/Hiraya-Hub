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
    navigate
}
from "./router.js";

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
supabase.auth.onAuthStateChange((event) => {
    if (event !== "SIGNED_OUT") return;

    // Do not await Supabase calls inside this callback: Supabase holds an
    // internal auth lock while notifying listeners. Defer UI work until it
    // has released that lock.
    window.setTimeout(() => {
        updateSidebarAuth()
            .then(() => navigate("/"))
            .catch(error => {
                console.error("Hiraya Hub: unable to finish the sign-out redirect.", error);
                navigate("/");
            });
    }, 0);
});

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