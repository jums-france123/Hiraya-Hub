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

/* =========================
   TOPIC IMAGE LOADING
   Main lesson visuals use Wikipedia thumbnails.
   Core Concepts use Wikimedia Commons diagrams searched from each card's actual description.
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

    const conceptCards = Array.from(app.querySelectorAll("[data-concept-image]"));
    const conceptStopWords = new Set(
        "about above after again also among and are around because been before being below between both but can could does each from further had has have here how into its itself just like many more most much must near only other our over same should some such than that the their them then there these they this those through too under until use used using very was were what when where which while with would".split(" ")
    );
    const conceptVisualTerms = /\\b(diagram|illustration|schematic|cross.?section|structure|cycle|model|chart|graph|map|anatomy|layout|elements|flowchart|drawing)\\b/i;

    function getConceptSearchTerms(panel) {
        const words = [
            ...(panel.dataset.conceptTitle || "").toLowerCase().match(/[a-z0-9]+/g) || [],
            ...(panel.dataset.conceptText || "").toLowerCase().match(/[a-z0-9]+/g) || [],
            ...(panel.dataset.lessonTitle || "").toLowerCase().match(/[a-z0-9]+/g) || []
        ];
        return [...new Set(words.filter(word => word.length > 2 && !conceptStopWords.has(word)))].slice(0, 12);
    }

    async function searchCommonsConceptImages(query) {
        const params = new URLSearchParams({
            action: "query",
            format: "json",
            origin: "*",
            generator: "search",
            gsrsearch: query,
            gsrnamespace: "6",
            gsrlimit: "10",
            prop: "imageinfo",
            iiprop: "url",
            iiurlwidth: "1000"
        });
        const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
        if (!response.ok) throw new Error("Wikimedia Commons image search failed");
        const data = await response.json();
        return Object.values(data.query?.pages || {}).filter(file => file.imageinfo?.[0]);
    }

    function chooseConceptImage(files, terms) {
        return files
            .map(file => {
                const imageInfo = file.imageinfo[0];
                const title = (file.title || "").toLowerCase();
                const matchedTerms = terms.filter(term => title.includes(term)).length;
                const visualBonus = conceptVisualTerms.test(title) ? 5 : 0;
                const vectorBonus = /\\.svg$/i.test(title) ? 3 : 0;
                const unsuitablePenalty = /\\b(logo|icon|flag|screenshot|button|banner)\\b/i.test(title) ? 8 : 0;
                const dimensionsBonus = imageInfo.width >= 500 && imageInfo.height >= 250 ? 1 : 0;
                return {
                    file,
                    score: matchedTerms * 3 + visualBonus + vectorBonus + dimensionsBonus - unsuitablePenalty
                };
            })
            .sort((a, b) => b.score - a.score)[0]?.file || null;
    }

    async function loadConceptIllustration(panel) {
        if (panel.dataset.imageRequested) return;
        panel.dataset.imageRequested = "true";
        const image = panel.querySelector("img");
        const sourceLink = panel.querySelector("[data-concept-source]");
        const conceptTitle = panel.dataset.conceptTitle || "Core concept";
        const terms = getConceptSearchTerms(panel);
        const focusedTerms = terms.slice(0, 8).join(" ");
        const queries = [
            `${conceptTitle} ${focusedTerms} educational diagram`,
            `${conceptTitle} ${panel.dataset.lessonTitle || ""} ${focusedTerms} illustration`,
            `${conceptTitle} ${focusedTerms}`
        ];

        image.addEventListener("error", () => panel.classList.add("is-unavailable"), { once: true });

        try {
            let selectedFile = null;
            for (const query of queries) {
                const files = await searchCommonsConceptImages(query);
                selectedFile = chooseConceptImage(files, terms);
                if (selectedFile) break;
            }
            if (!selectedFile) throw new Error("No matching concept illustration was found");

            const imageInfo = selectedFile.imageinfo[0];
            const imageUrl = imageInfo.thumburl || imageInfo.url;
            if (!imageUrl) throw new Error("The selected file has no usable image URL");

            image.src = imageUrl;
            image.alt = `${conceptTitle} — visual explanation`;
            if (sourceLink && imageInfo.descriptionurl) {
                sourceLink.href = imageInfo.descriptionurl;
                sourceLink.textContent = `Source: ${selectedFile.title.replace(/^File:/, "")}`;
                sourceLink.title = "Open the image page on Wikimedia Commons";
            }
            panel.classList.add("is-loaded");
        } catch (error) {
            panel.classList.add("is-unavailable");
        }
    }

    const loadVisibleConceptImages = () => conceptCards.forEach(loadConceptIllustration);
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    observer.unobserve(entry.target);
                    loadConceptIllustration(entry.target);
                }
            });
        }, { rootMargin: "220px 0px" });
        conceptCards.forEach(panel => observer.observe(panel));
    } else {
        loadVisibleConceptImages();
    }

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    observer.unobserve(entry.target);
                    loadConceptImage(entry.target);
                }
            });
        }, { rootMargin: "220px 0px" });
        conceptCards.forEach(panel => observer.observe(panel));
    } else {
        conceptCards.forEach(loadConceptImage);
    }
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

    const lessonMatch = path.match(/^\/lesson\/([^/]+)\/(\d+)$/);

    if (lessonMatch) {
        const subjectSlug = lessonMatch[1];
        const subjectKey = subjectKeyFromSlug(subjectSlug);
        const lessonIndex = Number(lessonMatch[2]);

        applyTheme(`/${subjectSlug}`);
        app.innerHTML = LessonPage(subjectKey, lessonIndex);
        bindLessonLinks(app);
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

    await updateSidebarAuth();
}

/* =========================
   NAVIGATE
========================= */

export async function navigate(path) {
    const lessonMatch = path.match(/^\/lesson\/([^/]+)\/(\d+)$/);
    const themePath = lessonMatch ? `/${lessonMatch[1]}` : path;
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
