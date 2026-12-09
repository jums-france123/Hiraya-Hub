import { quizSections, quizSubjects } from "../data/quiz-data.js";
import { getQuizProgress, saveQuizProgress, clearQuizProgress } from "../services/progress.js";

const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);

const normalizeAnswer = value => String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

const sectionDefinitions = [
    { key: "multipleChoice", label: "Multiple Choice", short: "MULTIPLE CHOICE" },
    { key: "trueFalse", label: "True or False", short: "TRUE OR FALSE" },
    { key: "identification", label: "Identification", short: "IDENTIFICATION" }
];

export function QuizPage(subjectSlug) {
    const subject = quizSubjects[subjectSlug];
    const sections = quizSections[subjectSlug];

    if (!subject || !sections) {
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

    const totalQuestions = sectionDefinitions.reduce((total, section) => total + sections[section.key].length, 0);
    return `
        <main class="quiz-page" data-quiz-root data-subject="${escapeHTML(subjectSlug)}">
            <section class="quiz-shell">
                <a class="quiz-back-link" href="/${escapeHTML(subjectSlug)}" data-quiz-back>← Back to ${escapeHTML(subject)}</a>
                <header class="quiz-header">
                    <p class="quiz-eyebrow">HIRAYA HUB • KNOWLEDGE CHECK</p>
                    <h1>${escapeHTML(subject)} Quiz</h1>
                    <p>15 questions to test what you have learned. Read carefully and do your best!</p>
                    <div class="quiz-section-summary">
                        <span>5 Multiple Choice</span>
                        <span>5 True or False</span>
                        <span>5 Identification</span>
                    </div>
                </header>
                <div class="quiz-status">
                    <span data-quiz-progress-label>Question 1 of ${totalQuestions}</span>
                    <span data-quiz-score-label>Score: 0</span>
                </div>
                <div class="quiz-progress-track" aria-label="Quiz progress">
                    <div class="quiz-progress-fill" data-quiz-progress></div>
                </div>
                <section class="quiz-question-card" aria-live="polite">
                    <div class="quiz-question-meta">
                        <span class="quiz-question-type" data-question-type></span>
                        <p class="quiz-question-number" data-question-number>QUESTION 01</p>
                    </div>
                    <h2 data-question-text></h2>
                    <div class="quiz-options" data-quiz-options></div>
                    <form class="quiz-identification-form" data-identification-form hidden>
                        <label for="quiz-identification-answer">Your answer</label>
                        <input id="quiz-identification-answer" type="text" autocomplete="off" placeholder="Type your answer here..." data-identification-input>
                        <button class="quiz-next-btn" type="submit" data-identification-submit>Submit answer</button>
                    </form>
                    <div class="quiz-feedback" data-quiz-feedback hidden></div>
                    <div class="quiz-actions">
                        <span class="quiz-instruction" data-quiz-instruction>Select or enter your answer to continue.</span>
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
    const sections = quizSections[subjectSlug];
    if (!sections) return;

    const shuffleQuestions = items => {
        const shuffled = [...items];
        for (let index = shuffled.length - 1; index > 0; index -= 1) {
            const swapIndex = Math.floor(Math.random() * (index + 1));
            [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
        }
        return shuffled;
    };

    // Keep the three question formats grouped, but shuffle the questions
    // inside each format every time the quiz page is opened.
    const questionsBySection = sectionDefinitions.map(section => ({
        key: section.key,
        questions: shuffleQuestions(
            sections[section.key].map(question => ({
                ...question,
                type: section.key,
                typeLabel: section.label
            }))
        )
    }));

    // Avoid showing the same first multiple-choice question on consecutive
    // visits in the same browser tab.
    const firstQuestionKey = `hiraya-quiz-first-question-${subjectSlug}`;
    let previousFirstQuestion = null;
    const multipleChoice = questionsBySection[0].questions;
    try {
        previousFirstQuestion = sessionStorage.getItem(firstQuestionKey);
    } catch (error) {
        console.warn("Hiraya Hub: unable to read the previous quiz question.", error);
    }
    if (
        multipleChoice.length > 1 &&
        multipleChoice[0].question === previousFirstQuestion
    ) {
        [multipleChoice[0], multipleChoice[1]] = [multipleChoice[1], multipleChoice[0]];
    }
    try {
        sessionStorage.setItem(firstQuestionKey, multipleChoice[0]?.question || "");
    } catch (error) {
        console.warn("Hiraya Hub: unable to save the previous quiz question.", error);
    }

    const questions = questionsBySection.flatMap(section => section.questions);
    let currentIndex = 0;
    let score = 0;
    let answered = false;
    let progressSaveQueue = Promise.resolve();

    const persistProgress = (completed = false) => {
        const snapshot = { answeredCount: currentIndex + (answered ? 1 : 0), score, completed };
        progressSaveQueue = progressSaveQueue.catch(() => {}).then(() => saveQuizProgress(subjectSlug, snapshot));
        progressSaveQueue.catch(error => console.error("Hiraya Hub: unable to save quiz progress.", error));
        return progressSaveQueue;
    };

    const progressLabel = root.querySelector("[data-quiz-progress-label]");
    const scoreLabel = root.querySelector("[data-quiz-score-label]");
    const progress = root.querySelector("[data-quiz-progress]");
    const number = root.querySelector("[data-question-number]");
    const typeLabel = root.querySelector("[data-question-type]");
    const questionText = root.querySelector("[data-question-text]");
    const optionsContainer = root.querySelector("[data-quiz-options]");
    const identificationForm = root.querySelector("[data-identification-form]");
    const identificationInput = root.querySelector("[data-identification-input]");
    const feedback = root.querySelector("[data-quiz-feedback]");
    const instruction = root.querySelector("[data-quiz-instruction]");
    const nextButton = root.querySelector("[data-quiz-next]");

    const answerQuestion = async (isCorrect, explanation, correctAnswer = "") => {
        if (answered) return;
        answered = true;
        if (isCorrect) score += 1;
        scoreLabel.textContent = `Score: ${score}`;

        feedback.hidden = false;
        feedback.className = `quiz-feedback ${isCorrect ? "feedback-correct" : "feedback-incorrect"}`;
        feedback.innerHTML = `
            <strong>${isCorrect ? "That's correct!" : "Not quite."}</strong>
            ${correctAnswer ? `<span class="quiz-correct-answer">Correct answer: ${escapeHTML(correctAnswer)}</span>` : ""}
            <span>${escapeHTML(explanation)}</span>
        `;
        instruction.textContent = isCorrect ? "Nice work. Continue when you're ready." : "Review the correct answer before continuing.";
        nextButton.disabled = false;
        await persistProgress();
    };

    const renderQuestion = () => {
        const question = questions[currentIndex];
        answered = false;
        progressLabel.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
        scoreLabel.textContent = `Score: ${score}`;
        progress.style.width = `${(currentIndex / questions.length) * 100}%`;
        number.textContent = `QUESTION ${String(currentIndex + 1).padStart(2, "0")}`;
        typeLabel.textContent = question.typeLabel;
        questionText.textContent = question.question;
        optionsContainer.innerHTML = "";
        optionsContainer.hidden = question.type === "identification";
        identificationForm.hidden = question.type !== "identification";
        identificationInput.value = "";
        identificationInput.disabled = false;
        identificationForm.querySelector("button").disabled = false;

        if (question.type === "multipleChoice") {
            optionsContainer.innerHTML = question.options.map((option, index) => `
                <button class="quiz-option" type="button" data-option-index="${index}">
                    <span class="quiz-option-letter">${String.fromCharCode(65 + index)}</span>
                    <span>${escapeHTML(option)}</span>
                </button>
            `).join("");
        } else if (question.type === "trueFalse") {
            optionsContainer.innerHTML = ["True", "False"].map((option, index) => `
                <button class="quiz-option" type="button" data-boolean-answer="${index === 0}">
                    <span class="quiz-option-letter">${index === 0 ? "T" : "F"}</span>
                    <span>${option}</span>
                </button>
            `).join("");
        }

        feedback.hidden = true;
        feedback.textContent = "";
        feedback.className = "quiz-feedback";
        instruction.textContent = question.type === "identification" ? "Type your answer and submit it." : "Select one answer to continue.";
        nextButton.disabled = true;
        nextButton.textContent = currentIndex === questions.length - 1 ? "See my results →" : "Next question →";
    };

    let isAuthenticated = false;

    const showResults = () => {
        void persistProgress(true);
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
                <p class="quiz-result-breakdown">5 Multiple Choice · 5 True or False · 5 Identification</p>
                <div class="quiz-result-actions">
                    ${isAuthenticated
                        ? '<p class="quiz-result-breakdown">This quiz can only be completed once per account.</p>'
                        : '<button class="quiz-next-btn" type="button" data-quiz-retry>Try again</button>'}
                    <a class="quiz-secondary-btn" href="/${escapeHTML(subjectSlug)}" data-quiz-back>Back to ${escapeHTML(subject)}</a>
                </div>
            </div>
        `;
        root.querySelector("[data-quiz-retry]")?.addEventListener("click", async () => {
            if (isAuthenticated) return;
            try { await clearQuizProgress(subjectSlug); navigate(`/quiz/${subjectSlug}`); }
            catch (error) { console.error("Hiraya Hub: unable to reset quiz progress.", error); }
        });
        root.querySelector("[data-quiz-back]").addEventListener("click", event => {
            event.preventDefault();
            navigate(`/${subjectSlug}`);
        });
    };

    optionsContainer.addEventListener("click", event => {
        const optionButton = event.target.closest("[data-option-index], [data-boolean-answer]");
        if (!optionButton || answered) return;

        const question = questions[currentIndex];
        if (question.type === "multipleChoice") {
            const selected = Number(optionButton.dataset.optionIndex);
            optionsContainer.querySelectorAll("[data-option-index]").forEach(button => {
                button.disabled = true;
                const optionIndex = Number(button.dataset.optionIndex);
                if (optionIndex === question.answer) button.classList.add("is-correct");
                if (optionIndex === selected && selected !== question.answer) button.classList.add("is-incorrect");
            });
            void answerQuestion(selected === question.answer, question.explanation, question.options[question.answer]);
        } else if (question.type === "trueFalse") {
            const selected = optionButton.dataset.booleanAnswer === "true";
            optionsContainer.querySelectorAll("[data-boolean-answer]").forEach(button => {
                button.disabled = true;
                const value = button.dataset.booleanAnswer === "true";
                if (value === question.answer) button.classList.add("is-correct");
                if (button === optionButton && selected !== question.answer) button.classList.add("is-incorrect");
            });
            void answerQuestion(selected === question.answer, question.explanation, question.answer ? "True" : "False");
        }
    });

    identificationForm.addEventListener("submit", event => {
        event.preventDefault();
        if (answered) return;
        const question = questions[currentIndex];
        const submitted = normalizeAnswer(identificationInput.value);
        if (!submitted) {
            identificationInput.focus();
            return;
        }
        const acceptedAnswers = (Array.isArray(question.answer) ? question.answer : [question.answer]).map(normalizeAnswer);
        const isCorrect = acceptedAnswers.includes(submitted);
        identificationInput.disabled = true;
        identificationForm.querySelector("button").disabled = true;
        void answerQuestion(isCorrect, question.explanation, Array.isArray(question.answer) ? question.answer[0] : question.answer);
    });

    nextButton.addEventListener("click", async () => {
        if (!answered) return;
        currentIndex += 1;
        answered = false;
        await persistProgress(currentIndex >= questions.length);
        if (currentIndex >= questions.length) showResults();
        else renderQuestion();
    });

    root.querySelector("[data-quiz-back]")?.addEventListener("click", event => {
        event.preventDefault();
        navigate(`/${subjectSlug}`);
    });

    // Restore saved score and answered count while using this visit's newly shuffled questions.
    getQuizProgress(subjectSlug).then(saved => {
        isAuthenticated = saved.isAuthenticated === true;
        currentIndex = Math.min(saved.answeredCount, questions.length);
        score = Math.min(saved.score, currentIndex);
        if (saved.completed || currentIndex >= questions.length) showResults();
        else renderQuestion();
    }).catch(error => {
        console.error("Hiraya Hub: unable to load saved quiz progress.", error);
        renderQuestion();
    });
}
