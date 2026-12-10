const THEME_STORAGE_KEY = "theme";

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

        applyTheme(theme);
        saveTheme(theme);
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
