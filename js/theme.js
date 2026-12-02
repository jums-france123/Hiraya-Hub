export function initializeTheme() {

    const darkBtn =
        document.getElementById(
            "dark-mode-btn"
        );

    const lightBtn =
        document.getElementById(
            "light-mode-btn"
        );

    if (darkBtn) {

        darkBtn.addEventListener(
            "click",
            () => {

                document.body.classList.add(
                    "dark-mode"
                );

                localStorage.setItem(
                    "theme",
                    "dark"
                );
            }
        );
    }

    if (lightBtn) {

        lightBtn.addEventListener(
            "click",
            () => {

                document.body.classList.remove(
                    "dark-mode"
                );

                localStorage.setItem(
                    "theme",
                    "light"
                );
            }
        );
    }
}

export function loadTheme() {

    const theme =
        localStorage.getItem(
            "theme"
        );

    if (theme === "dark") {

        document.body.classList.add(
            "dark-mode"
        );
    }
}