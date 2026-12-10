const THEME_STORAGE_KEY = "theme";

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-mode", isDark);

    document.querySelectorAll("#dark-mode-btn, #light-mode-btn").forEach(button => {
        const selected = button.id === (isDark ? "dark-mode-btn" : "light-mode-btn");
        button.setAttribute("aria-pressed", String(selected));
    });
}

export function initializeTheme() {
    // Delegate from document because the Profile page and its theme buttons
    // are rendered later by the client-side router.
    if (document.documentElement.dataset.themeControlsInitialized === "true") return;
    document.documentElement.dataset.themeControlsInitialized = "true";

    document.addEventListener("click", event => {
        const button = event.target.closest("#dark-mode-btn, #light-mode-btn");
        if (!button) return;

        const theme = button.id === "dark-mode-btn" ? "dark" : "light";
        applyTheme(theme);

        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch (error) {
            console.warn("Hiraya Hub: unable to save theme preference.", error);
        }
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
