const transitionEl = document.createElement("div");

transitionEl.className = "page-transition";

window.addEventListener("DOMContentLoaded", () => {
    document.body.appendChild(transitionEl);
});

export async function playTransition(background) {

    return new Promise((resolve) => {

        const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? 250
            : 1100;

        transitionEl.style.background = background;

        transitionEl.classList.remove(
            "active",
            "exit"
        );

        void transitionEl.offsetWidth;

        transitionEl.classList.add("active");

        setTimeout(() => {

            transitionEl.classList.remove("active");
            transitionEl.classList.add("exit");

            resolve();

        }, duration);

    });

}