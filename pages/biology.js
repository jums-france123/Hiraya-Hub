export default function BiologyPage() {
    return `
        <div class="subject-page biology-page">

            <section class="biology-container">

                <!-- LEFT SIDE -->

                <div class="biology-left">

                    <p class="biology-intro">
                        <i>“The study of</i>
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

                <div class="divider"></div>

                <!-- RIGHT SIDE -->

                <div class="biology-right">

                    <div class="lesson-grid">

                        <a href="/lesson/biology/0" class="lesson-card lesson-left">
                            <span class="lesson-number">1</span>
                            <span class="lesson-title">
                                Introduction to <br> Biology
                            </span>
                        </a>

                        <a href="/lesson/biology/1" class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Cell <br> Theory
                            </span>
                            <span class="lesson-number">2</span>
                        </a>

                        <a href="/lesson/biology/2" class="lesson-card lesson-left">
                            <span class="lesson-number">3</span>
                            <span class="lesson-title">
                                Parts of <br> a Cell
                            </span>
                        </a>

                        <a href="/lesson/biology/3" class="lesson-card lesson-right">
                            <span class="lesson-title">
                                DNA and <br> Genetics
                            </span>
                            <span class="lesson-number">4</span>
                        </a>

                        <a href="/lesson/biology/4" class="lesson-card lesson-left">
                            <span class="lesson-number">5</span>
                            <span class="lesson-title">
                                Photosynthesis
                            </span>
                        </a>

                        <a href="/lesson/biology/5" class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Human Body <br> Systems
                            </span>
                            <span class="lesson-number">6</span>
                        </a>

                        <a href="/lesson/biology/6" class="lesson-card lesson-left">
                            <span class="lesson-number">7</span>
                            <span class="lesson-title">
                                Classification <br> of Organisms
                            </span>
                        </a>

                        <a href="/lesson/biology/7" class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Ecosystem
                            </span>
                            <span class="lesson-number">8</span>
                        </a>

                    </div>

                    <div class="quiz-section">

                        <button class="quiz-btn">
                            Take a Quiz
                        </button>

                    </div>

                </div>

            </section>

        </div>
    `;
}
