export default function footer() {

    return `
        <footer class="footer">

            <div class="footer-content">

                <h3>
                    Hiraya Hub
                </h3>

                <p>
                    Your Educational Hub
                </p>

                <p>
                    Empowering students through
                    simplified learning resources.
                </p>

                <p>
                    © 2026 Hiraya Hub.
                    All Rights Reserved.
                </p>

            </div>

        </footer>
    `;

}

export function initializeFooter() {

    const footer =
        document.querySelector(
            ".footer"
        );

    if (!footer) return;

    window.addEventListener(
        "scroll",
        () => {

            const reachedBottom =

                window.innerHeight +
                window.scrollY >=

                document.documentElement
                    .scrollHeight - 50;

            if (reachedBottom) {

                footer.classList.add(
                    "show"
                );

            } else {

                footer.classList.remove(
                    "show"
                );

            }

        }
    );

}