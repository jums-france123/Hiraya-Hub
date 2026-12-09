import { quizBank, quizSubjects } from "../data/quiz-data.js";

const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);

export function QuizPage(subjectSlug) {
    const subject = quizSubjects[subjectSlug];
    const questions = quizBank[subjectSlug];

    if (!subject || !questions?.length) {
        return `
            <main class="quiz-page">
                <section class="quiz-shell quiz-unavailable">
                    <p class="quiz-eyebrow">HIRAYA HUB • PRACTICE</p>
                    <h1>Quiz unavailable</h1>
                    <p>We couldn't find a quiz for this subject.</p>
                    <a class="quiz-back-link" href="/">Return to home</a>
                </section>
            </main>
        `;
    }

    return `
        <main class="quiz-page" data-quiz-root data-subject="${escapeHTML(subjectSlug)}">
            <section class="quiz-shell">
                <a class="quiz-back-link" href="/${escapeHTML(subjectSlug)}" data-quiz-back>← Back to ${escapeHTML(subject)}</a>
                <header class="quiz-header">
                    <p class="quiz-eyebrow">HIRAYA HUB • KNOWLEDGE CHECK</p>
                    <h1>${escapeHTML(subject)} Quiz</h1>
                    <p>Take your time, choose the best answer, and learn from the explanations.</p>
                </header>
                <div class="quiz-status">
                    <span data-quiz-progress-label>Question 1 of ${questions.length}</span>
                    <span data-quiz-score-label>Score: 0</span>
                </div>
                <div class="quiz-progress-track" aria-label="Quiz progress">
                    <div class="quiz-progress-fill" data-quiz-progress></div>
                </div>
                <section class="quiz-question-card" aria-live="polite">
                    <p class="quiz-question-number" data-question-number>QUESTION 01</p>
                    <h2 data-question-text></h2>
                    <div class="quiz-options" data-quiz-options></div>
                    <div class="quiz-feedback" data-quiz-feedback hidden></div>
                    <div class="quiz-actions">
                        <span class="quiz-instruction" data-quiz-instruction>Select one answer to continue.</span>
                        <button class="quiz-next-btn" type="button" data-quiz-next disabled>Next question →</button>
                    </div>
                </section>
                <p class="quiz-footer-note">A little progress each day adds up to big results.</p>
            </section>
        </main>
    `;
}

export function bindQuizPage(app, navigate) {
    const root = app.querySelector("[data-quiz-root]");
    if (!root) return;

    const subjectSlug = root.dataset.subject;
    const subject = quizSubjects[subjectSlug];
    const questions = quizBank[subjectSlug] || [];
    if (!questions.length) return;

    let currentIndex = 0;
    let score = 0;
    let answered = false;

    const progressLabel = root.querySelector("[data-quiz-progress-label]");
    const scoreLabel = root.querySelector("[data-quiz-score-label]");
    const progress = root.querySelector("[data-quiz-progress]");
    const number = root.querySelector("[data-question-number]");
    const questionText = root.querySelector("[data-question-text]");
    const optionsContainer = root.querySelector("[data-quiz-options]");
    const feedback = root.querySelector("[data-quiz-feedback]");
    const instruction = root.querySelector("[data-quiz-instruction]");
    const nextButton = root.querySelector("[data-quiz-next]");

    const renderQuestion = () => {
        const question = questions[currentIndex];
        answered = false;
        progressLabel.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
        scoreLabel.textContent = `Score: ${score}`;
        progress.style.width = `${(currentIndex / questions.length) * 100}%`;
        number.textContent = `QUESTION ${String(currentIndex + 1).padStart(2, "0")}`;
        questionText.textContent = question.question;
        optionsContainer.innerHTML = question.options.map((option, index) => `
            <button class="quiz-option" type="button" data-option-index="${index}">
                <span class="quiz-option-letter">${String.fromCharCode(65 + index)}</span>
                <span>${escapeHTML(option)}</span>
            </button>
        `).join("");
        feedback.hidden = true;
        feedback.textContent = "";
        feedback.className = "quiz-feedback";
        instruction.textContent = "Select one answer to continue.";
        nextButton.disabled = true;
        nextButton.textContent = currentIndex === questions.length - 1 ? "See my results →" : "Next question →";
    };

    const showResults = () => {
        const percentage = Math.round((score / questions.length) * 100);
        progress.style.width = "100%";
        progressLabel.textContent = "Quiz completed";
        scoreLabel.textContent = `Final score: ${score}/${questions.length}`;
        root.querySelector(".quiz-question-card").innerHTML = `
            <div class="quiz-result">
                <p class="quiz-eyebrow">YOUR RESULT</p>
                <div class="quiz-result-score">${percentage}%</div>
                <h2>${percentage >= 80 ? "Excellent work!" : percentage >= 60 ? "Good effort!" : "Keep learning!"}</h2>
                <p>You answered <strong>${score} out of ${questions.length}</strong> questions correctly in ${escapeHTML(subject)}.</p>
                <div class="quiz-result-actions">
                    <button class="quiz-next-btn" type="button" data-quiz-retry>Try again</button>
                    <a class="quiz-secondary-btn" href="/${escapeHTML(subjectSlug)}" data-quiz-back>Back to ${escapeHTML(subject)}</a>
                </div>
            </div>
        `;
        root.querySelector("[data-quiz-retry]").addEventListener("click", () => {
            currentIndex = 0;
            score = 0;
            renderQuestion();
        });
        root.querySelector("[data-quiz-back]").addEventListener("click", event => {
            event.preventDefault();
            navigate(`/${subjectSlug}`);
        });
    };

    optionsContainer.addEventListener("click", event => {
        const optionButton = event.target.closest("[data-option-index]");
        if (!optionButton || answered) return;

        answered = true;
        const selected = Number(optionButton.dataset.optionIndex);
        const question = questions[currentIndex];
        const optionButtons = [...optionsContainer.querySelectorAll("[data-option-index]")];
        optionButtons.forEach(button => {
            button.disabled = true;
            const optionIndex = Number(button.dataset.optionIndex);
            if (optionIndex === question.answer) button.classList.add("is-correct");
            if (optionIndex === selected && selected !== question.answer) button.classList.add("is-incorrect");
        });

        const isCorrect = selected === question.answer;
        if (isCorrect) score += 1;
        scoreLabel.textContent = `Score: ${score}`;
        feedback.hidden = false;
        feedback.classList.add(isCorrect ? "feedback-correct" : "feedback-incorrect");
        feedback.innerHTML = `<strong>${isCorrect ? "That's correct!" : "Not quite."}</strong> ${escapeHTML(question.explanation)}`;
        instruction.textContent = isCorrect ? "Nice work. Continue when you're ready." : "Review the explanation before continuing.";
        nextButton.disabled = false;
    });

    nextButton.addEventListener("click", () => {
        if (!answered) return;
        currentIndex += 1;
        if (currentIndex >= questions.length) {
            showResults();
        } else {
            renderQuestion();
        }
    });

    root.querySelector("[data-quiz-back]")?.addEventListener("click", event => {
        event.preventDefault();
        navigate(`/${subjectSlug}`);
    });

    renderQuestion();
}
