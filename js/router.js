// Profile
import { initializeProfile } from "../pages/profile.js";

// Sidebar
import { updateSidebarAuth } from "../components/sidebar.js";

// Page Themes
import { pageThemes } from "./page-themes.js";

// Transition
import { playTransition } from "./transition.js";
import {
    getLearningProgress,
    markLessonComplete
} from "../services/progress.js";

// Main Pages
import HomePage from "../pages/home.js";
import LoginPage from "../pages/login.js";
import RegisterPage from "../pages/register.js";
import ResetPasswordPage from "../pages/reset-password.js";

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
import { QuizPage, bindQuizPage } from "../pages/quiz.js";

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
    "/reset-password": ResetPasswordPage,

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
    "/register": "home",
    "/reset-password": "home"
};

const subjectKeyFromSlug = slug => slug === "earth-science"
    ? "earthScience"
    : slug;

function applyTheme(path) {
    const themeName = routeThemes[path];

    if (themeName && pageThemes[themeName]) {
        document.body.style.background = pageThemes[themeName].page;
        document.documentElement.style.setProperty(
            "--navbar-bg",
            pageThemes[themeName].navbar
        );
    }
}

function bindLessonLinks(app) {
    app.querySelectorAll("a[data-lesson-route]").forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();
            navigate(link.getAttribute("href"));
        });
    });
}

async function bindLessonProgress(app) {
    const button = app.querySelector("[data-mark-lesson-complete]");
    if (!button) return;

    const subject = button.dataset.subject;
    const lessonIndex = Number(button.dataset.lessonIndex);
    const message = app.querySelector(".lesson-completion-message");

    const setCompleted = () => {
        button.textContent = "✓ Lesson completed";
        button.classList.add("is-completed");
        button.disabled = true;
        if (message) message.textContent = "Your progress has been saved to your account.";
    };

    try {
        const progress = await getLearningProgress();
        if ((progress[subject] || []).map(Number).includes(lessonIndex)) {
            setCompleted();
        }
    } catch (error) {
        console.warn("Hiraya Hub: unable to load lesson progress.", error);
    }

    button.addEventListener("click", async () => {
        button.disabled = true;
        button.textContent = "Saving progress...";

        try {
            await markLessonComplete(subject, lessonIndex);
            setCompleted();
        } catch (error) {
            button.disabled = false;
            button.textContent = "✓ Mark this lesson complete";
            if (message) {
                message.textContent = error?.message || "Unable to save progress. Please log in and try again.";
            }
        }
    });
}

/* =========================
   TOPIC IMAGE LOADING
   Main lesson visuals use Wikipedia thumbnails.
   Core Concepts render original inline SVG illustrations locally.
========================= */

async function fetchWikipediaThumbnail(query, image) {
    const params = new URLSearchParams({
        action: "query",
        format: "json",
        origin: "*",
        generator: "search",
        gsrsearch: query,
        gsrnamespace: "0",
        gsrlimit: "1",
        prop: "pageimages|info",
        piprop: "thumbnail",
        pithumbsize: "900",
        inprop: "url"
    });
    const response = await fetch(`https://en.wikipedia.org/w/api.php?${params}`);
    if (!response.ok) throw new Error("Image search request failed");
    const data = await response.json();
    const page = Object.values(data.query?.pages || {})[0];
    if (!page?.thumbnail?.source) throw new Error("No topic image found");
    image.src = page.thumbnail.source;
    return page;
}

async function loadLessonBannerArt(app) {
    const banner = app.querySelector("[data-lesson-art]");
    if (!banner) return;

    const prompt = [
        "Create a premium, editorial educational hero photograph for a modern learning website.",
        "Wide landscape 16:5 composition, sophisticated cinematic lighting, realistic high-detail visual storytelling.",
        "The scene must accurately visualize this lesson's actual subject and concepts, not generic school imagery.",
        "Subject and lesson details: " + banner.dataset.lessonArt,
        "Compose the main subject and meaningful details toward the right half; keep the left half visually calm and darker for white title text overlay.",
        "Use a refined natural palette with deep teal, muted sage, warm ivory highlights, subtle depth, tasteful atmosphere.",
        "No text, no letters, no numbers, no typography, no logos, no watermark, no borders, no collage."
    ].join(" ");

    try {
        const response = await fetch(`/api/lesson-art?prompt=${encodeURIComponent(prompt)}`);
        if (!response.ok) throw new Error("AI lesson artwork is unavailable");
        const imageBlob = await response.blob();
        if (!imageBlob.type.startsWith("image/")) throw new Error("Invalid artwork response");
        const imageUrl = URL.createObjectURL(imageBlob);
        banner.style.backgroundImage = `url("${imageUrl}")`;
        banner.classList.add("is-art-loaded");
    } catch (error) {
        banner.classList.add("is-art-unavailable");
        console.warn("Hiraya Hub: lesson banner artwork could not be generated.", error);
    }
}

async function loadLessonTopicImages(app) {
    const imageNodes = app.querySelectorAll("[data-topic-image]");
    await Promise.all(Array.from(imageNodes).map(async image => {
        const topic = image.dataset.topicImage;
        image.addEventListener("error", () => {
            image.closest("[data-topic-photo]")?.classList.add("is-unavailable");
        }, { once: true });
        try {
            const page = await fetchWikipediaThumbnail(topic, image);
            image.alt = `${topic} — topic illustration`;
            const sourceLink = image.closest("[data-topic-photo]")?.querySelector("[data-topic-image-source]");
            if (sourceLink && page.fullurl) {
                sourceLink.href = page.fullurl;
                sourceLink.textContent = `Source: ${page.title}`;
            }
            image.closest("[data-topic-photo]")?.classList.add("is-loaded");
        } catch (error) {
            image.closest("[data-topic-photo]")?.classList.add("is-unavailable");
        }
    }));
}

function bindSubjectQuizButton(app, subjectSlug) {
    const button = app.querySelector(".subject-page .quiz-btn");
    if (!button) return;
    button.setAttribute("type", "button");
    button.setAttribute("aria-label", `Take the ${subjectSlug.replace(/-/g, " ")} quiz`);
    button.addEventListener("click", () => navigate(`/quiz/${subjectSlug}`));
}

function bindSubjectLessonCards(app, subjectSlug) {
    const cards = app.querySelectorAll(".subject-page .lesson-card");

    cards.forEach((card, index) => {
        const destination = `/lesson/${subjectSlug}/${index}`;

        if (card.tagName === "A") {
            card.setAttribute("href", destination);
            card.setAttribute("aria-label", `Open lesson ${index + 1}`);
        } else {
            card.setAttribute("role", "link");
            card.setAttribute("tabindex", "0");
            card.setAttribute("aria-label", `Open lesson ${index + 1}`);
        }

        card.addEventListener("click", event => {
            if (event.target.closest("button")) return;
            if (card.tagName === "A") event.preventDefault();
            navigate(destination);
        });

        if (card.tagName !== "A") {
            card.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigate(destination);
                }
            });
        }
    });
}

function animatePageContent(app) {
    const pageContent = app.firstElementChild;
    if (!pageContent) return;

    app.classList.remove("page-content-enter");
    void pageContent.offsetWidth;

    pageContent.addEventListener("animationend", () => {
        app.classList.remove("page-content-enter");
    }, { once: true });

    app.classList.add("page-content-enter");
}

/* =========================
   RENDER PAGE
========================= */

export async function renderPage() {
    const path = window.location.pathname;
    const app = document.getElementById("app");

    if (!app) {
        console.error("Missing #app container");
        return;
    }

    const quizMatch = path.match(/^\/quiz\/([^/]+)$/);

    if (quizMatch) {
        const subjectSlug = quizMatch[1];
        applyTheme(`/${subjectSlug}`);
        app.innerHTML = QuizPage(subjectSlug);
        animatePageContent(app);
        bindQuizPage(app, navigate);
        await updateSidebarAuth();
        window.scrollTo(0, 0);
        return;
    }

    const lessonMatch = path.match(/^\/lesson\/([^/]+)\/(\d+)$/);

    if (lessonMatch) {
        const subjectSlug = lessonMatch[1];
        const subjectKey = subjectKeyFromSlug(subjectSlug);
        const lessonIndex = Number(lessonMatch[2]);

        applyTheme(`/${subjectSlug}`);
        app.innerHTML = LessonPage(subjectKey, lessonIndex);
        animatePageContent(app);
        bindLessonLinks(app);
        bindLessonProgress(app);
        loadLessonBannerArt(app);
        loadLessonTopicImages(app);

        await updateSidebarAuth();
        window.scrollTo(0, 0);
        return;
    }

    const page = routes[path];
    applyTheme(path);

    if (page) {
        app.innerHTML = await page();

        if (app.querySelector(".subject-page")) {
            bindSubjectLessonCards(app, path.slice(1));
            bindSubjectQuizButton(app, path.slice(1));
        }

        if (path === "/profile") {
            initializeProfile();
        }
    } else {
        app.innerHTML = `
            <div style="padding:250px;">
                <h1 style="text-align:center;font-size:75px;font-family:Courier New;">404</h1>
                <p style="text-align:center;font-size:50px;font-family:Courier New;">Page not found.</p>
            </div>
        `;
    }

    animatePageContent(app);
    await updateSidebarAuth();
}

/* =========================
   NAVIGATE
========================= */

export async function navigate(path) {
    const lessonMatch = path.match(/^\/lesson\/([^/]+)\/(\d+)$/);
    const quizMatch = path.match(/^\/quiz\/([^/]+)$/);
    const themePath = lessonMatch ? `/${lessonMatch[1]}` : quizMatch ? `/${quizMatch[1]}` : path;
    const themeName = routeThemes[themePath];

    if (themeName && pageThemes[themeName]) {
        await playTransition(pageThemes[themeName].page);
    }

    history.pushState({}, "", path);
    await renderPage();
}

/* =========================
   BROWSER NAVIGATION
========================= */

window.addEventListener("popstate", renderPage);
