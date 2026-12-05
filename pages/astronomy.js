export default function AstronomyPage() {
    return `
        <div class="subject-page astronomy-page">

            <section class="astronomy-container">

                <!-- LEFT SIDE -->
                <div class="astronomy-left">

                    <h1 class="astronomy-title">
                        ''Astronomy
                    </h1>

                    <p class="astronomy-quote">
                        <i>
                            compels the soul to look <br>
                            upwards and lead us from <br>
                            this world to another. "
                        </i>
                    </p>

                    <p class="astronomy-author">
                        – Plato
                    </p>

                </div>

                <div class="divider"></div>

                <!-- RIGHT SIDE -->
                <div class="astronomy-right">

                    <div class="lesson-grid">

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">1</span>
                            <span class="lesson-title">
                                The <br> Earth
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                The Solar <br> System
                            </span>
                            <span class="lesson-number">2</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">3</span>
                            <span class="lesson-title">
                                Moon <br> Phases
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Stars
                            </span>
                            <span class="lesson-number">4</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">5</span>
                            <span class="lesson-title">
                                Galaxies
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Space <br> Exploration
                            </span>
                            <span class="lesson-number">6</span>
                        </div>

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