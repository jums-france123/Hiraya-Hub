export default function HtmlPage() {
    return `
        <div class="subject-page html-page">

            <section class="html-container">

                <!-- LEFT SIDE -->
                <div class="html-left">

                    <h1 class="html-title">
                        ''HTML
                    </h1>

                    <p class="html-quote">
                        <i>
                            is the <b>blueprint</b> of the web, <br>
                            where creativity meets structure <br>
                            and ideas comes to life.”
                        </i>
                    </p>

                    <p class="html-author">
                        – Hiraya Team
                    </p>

                </div>

                <div class="divider"></div>

                <!-- RIGHT SIDE -->
                <div class="html-right">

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