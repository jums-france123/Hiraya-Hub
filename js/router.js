import {
    initializeProfile
}
from "../pages/profile.js";

// Import Pages
// Main Pages
import HomePage from "../pages/home.js";
import LoginPage from "../pages/login.js";
import RegisterPage from "../pages/register.js";

// Science
import BiologyPage from "../pages/biology.js";
import EarthSciencePage from "../pages/earth-science.js";
import AstronomyPage from "../pages/astronomy.js";

// Math
import AlgebraPage from "../pages/algebra.js";
import GeometryPage from "../pages/geometry.js";
import StatisticsPage from "../pages/statistics.js";

// Web Dev
import HtmlPage from "../pages/html.js";
import CssPage from "../pages/css.js";
import JavascriptPage from "../pages/javascript.js";

// Profile
import DashboardPage from "../pages/dashboard.js";
import ProfilePage from "../pages/profile.js";
import SettingsPage from "../pages/settings.js";

// Routes
const routes = {
    "/": HomePage,

    "/login": LoginPage,
    "/register": RegisterPage,

    "/biology": BiologyPage,
    "/earth-science": EarthSciencePage,
    "/astronomy": AstronomyPage,

    "/algebra": AlgebraPage,
    "/geometry": GeometryPage,
    "/statistics": StatisticsPage,

    "/html": HtmlPage,
    "/css": CssPage,
    "/javascript": JavascriptPage,

    "/dashboard": DashboardPage,
    "/profile": ProfilePage,
    "/settings": SettingsPage
};

// Render current page
export async function renderPage() {
    const path = window.location.pathname;

    const page = routes[path];

    const app = document.getElementById("app");

    if (!app) {
        console.error("Missing #app container");
        return;
    }

    if (page) {
        app.innerHTML =
            await page();

        if(path === "/profile"){
            initializeProfile();
        }
    } else {
        app.innerHTML = `
            <div style="padding: 40px;">
                <h1>404</h1>
                <p>Page not found.</p>
            </div>
        `;
    }

}

// Navigate programmatically
export async function navigate(path) {

    history.pushState(
        {},
        "",
        path
    );

    await renderPage();
}

// Handle browser back/forward
window.addEventListener("popstate", renderPage);