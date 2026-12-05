export default function StatisticsPage() {
    return `
        <div class="subject-page stats-page">

            <section class="stats-container">

                <!-- LEFT SIDE -->
                <div class="stats-left">

                    <p class="stats-intro">
                        <i>“Facts are stubborn, but</i>
                    </p>

                    <h1 class="stats-title">
                        Statistics
                    </h1>

                    <p class="stats-quote">
                        <i>
                            are more pliable”
                        </i>
                    </p>

                    <p class="stats-author">
                        – Mark Twain
                    </p>

                </div>

                <div class="divider"></div>

                <!-- RIGHT SIDE -->
                <div class="stats-right">

                    <div class="lesson-grid">

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">1</span>
                            <span class="lesson-title">
                                Introduction to <br> Statistics
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Data Collection and <br> Types of Data
                            </span>
                            <span class="lesson-number">2</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">3</span>
                            <span class="lesson-title">
                                Organizing and <br> Presenting Data
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Measures of <br> Central Tendency
                            </span>
                            <span class="lesson-number">4</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">5</span>
                            <span class="lesson-title">
                                Measures of <br> Dispersion
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Probability <br> Basics
                            </span>
                            <span class="lesson-number">6</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">7</span>
                            <span class="lesson-title">
                                Sampling and <br> Surveys
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Data Interpretation <br> Decision Making
                            </span>
                            <span class="lesson-number">8</span>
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