export default function EarthSciencePage() {
    return `
        <div class="subject-page earthscience-page">

            <section class="earthscience-container">

                <!-- LEFT SIDE -->
                <div class="earthscience-left">

                    <p class="earthscience-intro">
                        <i>“We're looking at</i>
                    </p>

                    <h1 class="earthscience-title">
                        Earth Science
                    </h1>

                    <p class="earthscience-quote">
                        <i>
                        observing our planet..... <br>
                        And on a human level, using <br>
                        ourselves as test subjects.”
                        </i>
                    </p>

                    <p class="earthscience-author">
                        – Laurel Clark
                    </p>

                </div>

                <div class="divider"></div>

                <!-- RIGHT SIDE -->
                <div class="earthscience-right">

                    <div class="lesson-grid">

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">1</span>
                            <span class="lesson-title">
                                Earth's <br> Structure
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Plate <br> Tectonics
                            </span>
                            <span class="lesson-number">2</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">3</span>
                            <span class="lesson-title">
                                Weather and <br> Climate
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Minerals and <br> Rocks
                            </span>
                            <span class="lesson-number">4</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">5</span>
                            <span class="lesson-title">
                                Oceanography
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Natural <br> Hazard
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