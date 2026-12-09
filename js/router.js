// Profile
import { initializeProfile } from "../pages/profile.js";

// Sidebar
import { updateSidebarAuth } from "../components/sidebar.js";

// Page Themes
import { pageThemes } from "./page-themes.js";

// Transition
import { playTransition } from "./transition.js";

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

// Lesson View
import { LessonPage } from "../pages/lesson.js";

// Profile
import DashboardPage from "../pages/dashboard.js";
import ProfilePage from "../pages/profile.js";
import SettingsPage from "../pages/settings.js";

/* =========================
   ROUTES
========================= */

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

/* =========================
   PAGE THEMES
========================= */

const routeThemes = {
    "/": "home",

    "/biology": "biology",
    "/earth-science": "earthScience",
    "/astronomy": "astronomy",

    "/algebra": "algebra",
    "/geometry": "geometry",
    "/statistics": "statistics",

    "/html": "html",
    "/css": "css",
    "/javascript": "javascript",

    "/dashboard": "home",
    "/profile": "home",
    "/settings": "home",

    "/login": "home",
    "/register": "home"
};

/* =========================
   APPLY THEME
========================= */

function applyTheme(path) {

    const themeName = routeThemes[path];

    if (
        themeName &&
        pageThemes[themeName]
    ) {

        document.body.style.background =
            pageThemes[themeName].page;

        document.documentElement.style.setProperty(
            "--navbar-bg",
            pageThemes[themeName].navbar
        );

    }
}

/* =========================
   RENDER PAGE
========================= */

export async function renderPage() {

    const path =
        window.location.pathname;

    const app =
        document.getElementById("app");

    if (!app) {
        console.error(
            "Missing #app container"
        );
        return;
    }

    /* -------------------------
       LESSON ROUTES
    ------------------------- */

    const lessonMatch =
        path.match(
            /^\/lesson\/([^/]+)\/(\d+)$/
        );

    if (lessonMatch) {

        const subject =
            lessonMatch[1];

        const lessonIndex =
            Number(
                lessonMatch[2]
            );

        applyTheme(`/${subject}`);

        app.innerHTML =
            LessonPage(
                subject,
                lessonIndex
            );

        await updateSidebarAuth();
        return;
    }

    /* -------------------------
       NORMAL ROUTES
    ------------------------- */

    const page =
        routes[path];

    applyTheme(path);

    if (page) {

        app.innerHTML =
            await page();

        // The original subject cards that were non-anchor elements now open
        // the corresponding existing lesson route, without changing lesson data.
        const subjectKey = path.slice(1);
        const lessonSubject = subjectKey === "earth-science"
            ? "earthScience"
            : subjectKey;
        const lessonCards = app.querySelectorAll(
            ".subject-page .lesson-card:not(a)"
        );
        lessonCards.forEach((card, index) => {
            card.addEventListener("click", () => {
                navigate(`/lesson/${lessonSubject}/${index}`);
            });
            card.setAttribute("role", "link");
            card.setAttribute("tabindex", "0");
            card.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigate(`/lesson/${lessonSubject}/${index}`);
                }
            });
        });

        if (
            path === "/profile"
        ) {
            initializeProfile();
        }

    } else {

        app.innerHTML = `
            <div style="padding:250px;">

                <h1
                    style="
                    text-align:center;
                    font-size:75px;
                    font-family:Courier New;
                ">
                    404
                </h1>

                <p
                    style="
                    text-align:center;
                    font-size:50px;
                    font-family:Courier New;
                ">
                    Page not found.
                </p>

            </div>
        `;
    }

    await updateSidebarAuth();
}

/* =========================
   NAVIGATE
========================= */

export async function navigate(
    path
) {

    console.log(
        "NAVIGATE FIRED:",
        path
    );

    const themeName =
        routeThemes[path];

    if (
        themeName &&
        pageThemes[themeName]
    ) {

        await playTransition(
            pageThemes[themeName]
                .page
        );
    }

    history.pushState(
        {},
        "",
        path
    );

    await renderPage();
}

/* =========================
   BROWSER NAVIGATION
========================= */

window.addEventListener(
    "popstate",
    renderPage
);