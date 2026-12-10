const THEME_STORAGE_KEY = "theme";
let themeTransitionInProgress = false;

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-mode", isDark);

    document.querySelectorAll("#dark-mode-btn, #light-mode-btn").forEach(button => {
        const selected = button.id === (isDark ? "dark-mode-btn" : "light-mode-btn");
        button.setAttribute("aria-pressed", String(selected));
    });

    const navbarButton = document.getElementById("navbar-theme-btn");
    if (navbarButton) {
        navbarButton.setAttribute("aria-pressed", String(isDark));
        navbarButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
        navbarButton.title = isDark ? "Switch to light mode" : "Switch to dark mode";
        navbarButton.innerHTML = isDark
            ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
            : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
    }
}

function saveTheme(theme) {
    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
        console.warn("Hiraya Hub: unable to save theme preference.", error);
    }
}

/*
 * Reuse the global route-reveal animation for theme changes.
 * The overlay covers the page first; the theme is switched only
 * after the reveal finishes, so the new palette appears smoothly.
 */
function transitionTheme(theme) {
    const isDark = theme === "dark";
    const currentlyDark = document.body.classList.contains("dark-mode");

    if (isDark === currentlyDark || themeTransitionInProgress) return;

    themeTransitionInProgress = true;

    const overlay = document.createElement("div");
    overlay.className = "page-transition theme-transition";
    overlay.setAttribute("aria-hidden", "true");
    overlay.style.background = isDark
        ? "#171e23"
        : "radial-gradient(circle at top left, #eeecdd 0%, #f0caa5 100%)";
    overlay.style.pointerEvents = "auto";
    document.body.appendChild(overlay);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fallbackDuration = reducedMotion ? 350 : 2150;
    let completed = false;

    const finishTransition = () => {
        if (completed) return;
        completed = true;

        applyTheme(theme);
        saveTheme(theme);
        overlay.remove();
        themeTransitionInProgress = false;
    };

    overlay.addEventListener("animationend", finishTransition, { once: true });

    requestAnimationFrame(() => {
        overlay.classList.add("active");
    });

    // Fallback in case the animation event is interrupted by the browser.
    window.setTimeout(finishTransition, fallbackDuration);
}

export function initializeTheme() {
    if (document.documentElement.dataset.themeControlsInitialized === "true") return;
    document.documentElement.dataset.themeControlsInitialized = "true";

    document.addEventListener("click", event => {
        const target = event.target instanceof Element ? event.target : event.target?.parentElement;
        const button = target?.closest("#dark-mode-btn, #light-mode-btn, #navbar-theme-btn");
        if (!button) return;

        const theme = button.id === "navbar-theme-btn"
            ? (document.body.classList.contains("dark-mode") ? "light" : "dark")
            : button.id === "dark-mode-btn" ? "dark" : "light";

        transitionTheme(theme);
    });
}

export function loadTheme() {
    let theme = "light";

    try {
        theme = localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
    } catch (error) {
        console.warn("Hiraya Hub: unable to read saved theme preference.", error);
    }

    applyTheme(theme);
}
