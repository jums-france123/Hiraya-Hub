export default function AlgebraPage() {
    return `
        <div class="subject-page algebra-page">

            <section class="algebra-container">

                <!-- LEFT SIDE -->
                <div class="algebra-left">

                    <h1 class="algebra-title">
                        "Algebra
                    </h1>

                    <p class="algebra-quote">
                        <i>
                            is the intellectual instrument <br>
                            which has been created for <br>
                            rendering clear quantitative <br>
                            aspect of the word. "
                        </i>
                    </p>

                    <p class="algebra-author">
                        – Alfred North Whitehead
                    </p>

                </div>

                <div class="divider"></div>

                <!-- RIGHT SIDE -->
                <div class="algebra-right">

                    <div class="lesson-grid">

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">1</span>
                            <span class="lesson-title">
                                Introduction to <br> Algebra
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Operations on <br> Algebraic Equation
                            </span>
                            <span class="lesson-number">2</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">3</span>
                            <span class="lesson-title">
                                Law of <br> Exponents
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Linear Equation <br> in One Variable
                            </span>
                            <span class="lesson-number">4</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">5</span>
                            <span class="lesson-title">
                                Linear <br> Inequalities
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Polynomials
                            </span>
                            <span class="lesson-number">6</span>
                        </div>

                        <div class="lesson-card lesson-left">
                            <span class="lesson-number">7</span>
                            <span class="lesson-title">
                                Factoring <br> Polynomials
                            </span>
                        </div>

                        <div class="lesson-card lesson-right">
                            <span class="lesson-title">
                                Systems of <br> Linear Inequalities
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