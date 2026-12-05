export default function JavascriptPage() {
    return `
        <div class="subject-page js-page">

            <section class="js-container">

                <!-- LEFT SIDE -->
                <div class="js-left">

                    <p class="js-intro">
                        <i>
                            “Where structure meets style, 
                        </i>
                    </p>

                    <h1 class="js-title">
                        JavaScript
                    </h1>

                    <p class="js-quote">
                        <i>
                            adds <b>motion, logic, and endless <br>
                            possibilities.</b>”
                        </i>
                    </p>

                    <p class="js-author">
                        – Hiraya Team
                    </p>

                </div>

                <div class="divider"></div>

                <!-- RIGHT SIDE -->
                <div class="js-right">

                    <div class="lesson-grid">

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">1</span>
                            <span class="lesson-title">
                                Introduction to <br> JavaScript
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Variable and <br> Data Types
                            </span>
                            <span class="lesson-number">2</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">3</span>
                            <span class="lesson-title">
                                Operators and <br> User Input
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Conditional <br> Statements
                            </span>
                            <span class="lesson-number">4</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">5</span>
                            <span class="lesson-title">
                                Loops
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Functions
                            </span>
                            <span class="lesson-number">6</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">7</span>
                            <span class="lesson-title">
                                Arrays and <br> of Objects
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                DOM Manipulation <br> and Events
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