export default function BiologyPage() {

    document.body.classList.add(
        "biology-theme"
    );

    requestAnimationFrame(() => {
        document.body.classList.add("biology-theme");
    });

    return `
        <div class="biology-page">

            <div class="biology-transition"></div>

            <section class="biology-container">

                <div class="biology-left">

                    <p class="biology-intro">
                        <i>
                            “The study of
                        </i>
                    </p>

                    <h1 class="biology-title">
                        Biology
                    </h1>

                    <p class="biology-quote">
                        <i>
                            enables us to appreciate the
                            beauty and intricacy of life”
                            
                        </i>
                    </p>

                    <p class="biology-author">
                        – Dr. Jane Goodall
                    </p>

                </div>

                <div class="biology-divider"></div>

                <div class="biology-right">

                    <!-- LESSONS HERE -->

                </div>

            </section>

        </div>
    `;
}