export default function CssPage() {
    return `
        <div class="subject-page css-page">

            <section class="css-container">

                <!-- LEFT SIDE -->
                <div class="css-left">

                    <h1 class="css-title">
                        ''CSS
                    </h1>

                    <p class="css-quote">
                        <i>
                            is the <b>art</b> of the web, <br>
                            transforming simple structure <br>
                            into engaging digital experiences.”
                        </i>
                    </p>

                    <p class="css-author">
                        – Hiraya Team
                    </p>

                </div>

                <div class="divider"></div>

                <!-- RIGHT SIDE -->
                <div class="css-right">

                    <div class="lesson-grid">

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">1</span>
                            <span class="lesson-title">
                                Introduction to <br> HTML
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Text Formatting <br> and Headings
                            </span>
                            <span class="lesson-number">2</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">3</span>
                            <span class="lesson-title">
                                Links and <br> Images
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Lists
                            </span>
                            <span class="lesson-number">4</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">5</span>
                            <span class="lesson-title">
                                Tables
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Forms and <br> User Input
                            </span>
                            <span class="lesson-number">6</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">7</span>
                            <span class="lesson-title">
                                Semantic <br> HTML
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Create Simple <br> Web Page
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