import { lessons } from "../data/lessons.js";

const subjectKeys = {
    "earth-science": "earthScience",
    earthScience: "earthScience"
};

const subjectSlugs = {
    earthScience: "earth-science"
};

const subjectAccents = {
    biology: "#236d52",
    earthScience: "#315f79",
    astronomy: "#713d78",
    algebra: "#146c72",
    geometry: "#98752c",
    statistics: "#4b4b83",
    html: "#b9542c",
    css: "#315fc3",
    javascript: "#8b7410"
};

const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
})[character]);

export function LessonPage(subject = "biology", lessonIndex = 0) {
    const subjectKey = subjectKeys[subject] || subject;
    const course = lessons[subjectKey];

    if (!course) {
        return `
            <section class="lesson-page lesson-page--not-found">
                <div class="lesson-not-found">
                    <p class="lesson-eyebrow">HIRAYA HUB</p>
                    <h1>Lesson not found</h1>
                    <p>We couldn't find this subject. Return to the subject list and choose a lesson.</p>
                    <a href="/" data-lesson-route>Back to Home <span aria-hidden="true">→</span></a>
                </div>
            </section>
        `;
    }

    const index = Number(lessonIndex);
    const currentLesson = course.lessons[index];

    if (!Number.isInteger(index) || index < 0 || !currentLesson) {
        return `
            <section class="lesson-page lesson-page--not-found">
                <div class="lesson-not-found">
                    <p class="lesson-eyebrow">${escapeHTML(course.category)}</p>
                    <h1>Lesson not found</h1>
                    <p>This lesson number isn't available in ${escapeHTML(course.title)}.</p>
                    <a href="/${subjectSlugs[subjectKey] || subjectKey}" data-lesson-route>Back to ${escapeHTML(course.title)} <span aria-hidden="true">→</span></a>
                </div>
            </section>
        `;
    }

    const slug = subjectSlugs[subjectKey] || subjectKey;
    const accent = subjectAccents[subjectKey] || "#537b70";
    const safeTitle = escapeHTML(currentLesson);
    const safeCourse = escapeHTML(course.title);
    const safeCategory = escapeHTML(course.category);

    const sidebarLessons = course.lessons.map((lesson, lessonNumber) => {
        const active = lessonNumber === index;
        return `
            <a
                class="lesson-link ${active ? "active" : ""}"
                href="/lesson/${slug}/${lessonNumber}"
                data-lesson-route
                ${active ? 'aria-current="page"' : ""}
            >
                <span class="lesson-link-number">L${lessonNumber + 1}</span>
                <span class="lesson-link-title">${escapeHTML(lesson)}</span>
                ${active ? '<span class="lesson-link-indicator" aria-hidden="true">●</span>' : ""}
            </a>
        `;
    }).join("");

    const previousLesson = index > 0
        ? `<a class="lesson-step lesson-step--previous" href="/lesson/${slug}/${index - 1}" data-lesson-route><span>← Previous Lesson</span><strong>${escapeHTML(course.lessons[index - 1])}</strong></a>`
        : '<span class="lesson-step lesson-step--disabled"><span>← Previous Lesson</span><strong>You are at the beginning</strong></span>';

    const nextLesson = index < course.lessons.length - 1
        ? `<a class="lesson-step lesson-step--next" href="/lesson/${slug}/${index + 1}" data-lesson-route><span>Next Lesson →</span><strong>${escapeHTML(course.lessons[index + 1])}</strong></a>`
        : '<span class="lesson-step lesson-step--disabled"><span>Next Lesson →</span><strong>You have reached the final lesson</strong></span>';

    return `
        <section class="lesson-page lesson-page--${subjectKey}" style="--lesson-accent: ${accent};">

            <aside class="lesson-sidebar" aria-label="Course lessons">
                <div class="lesson-sidebar-heading">
                    <p class="lesson-eyebrow">${safeCategory} COURSE</p>
                    <h1 class="subject-title">${safeCourse}</h1>
                    <p class="lesson-count">${course.lessons.length} lessons in this learning path</p>
                </div>

                <nav class="lesson-index" aria-label="${safeCourse} lesson list">
                    <p class="lesson-index-title">LESSON CONTENTS</p>
                    ${sidebarLessons}
                </nav>

                <div class="lesson-guide">
                    <span class="lesson-guide-icon" aria-hidden="true">✦</span>
                    <div>
                        <h2>Study at your pace</h2>
                        <p>Choose any lesson from this list. Your current lesson is highlighted.</p>
                    </div>
                </div>
            </aside>

            <main class="lesson-content">
                <header class="lesson-banner">
                    <div class="lesson-banner-copy">
                        <p class="lesson-eyebrow">${safeCategory} / ${safeCourse}</p>
                        <p class="lesson-banner-number">LESSON ${String(index + 1).padStart(2, "0")}</p>
                        <h2>${safeTitle}</h2>
                        <p class="lesson-banner-caption">Explore, understand, and learn with Hiraya Hub.</p>
                    </div>
                    <div class="lesson-banner-art" aria-hidden="true">
                        <span class="lesson-art-orbit lesson-art-orbit--one"></span>
                        <span class="lesson-art-orbit lesson-art-orbit--two"></span>
                        <span class="lesson-art-core">${String(index + 1).padStart(2, "0")}</span>
                    </div>
                </header>

                <article class="lesson-article">
                    <section class="content-section lesson-introduction">
                        <p class="lesson-section-kicker">WELCOME TO THE LESSON</p>
                        <h2>What is ${safeTitle}?</h2>
                        <p>
                            This lesson is part of the ${safeCourse} learning path.
                            Use the sections below to work through the topic, review its
                            important ideas, and build your understanding one step at a time.
                        </p>
                    </section>

                    <section class="content-section">
                        <div class="lesson-section-heading">
                            <div>
                                <p class="lesson-section-kicker">01 / START HERE</p>
                                <h2>Lesson Overview</h2>
                            </div>
                            <span class="lesson-section-mark" aria-hidden="true">01</span>
                        </div>
                        <div class="lesson-reading-panel">
                            <p class="lesson-content-note">
                                Lesson material for <strong>${safeTitle}</strong> will be placed in this section.
                            </p>
                        </div>
                    </section>

                    <section class="content-section">
                        <div class="lesson-section-heading">
                            <div>
                                <p class="lesson-section-kicker">02 / GO DEEPER</p>
                                <h2>Core Concepts</h2>
                            </div>
                            <span class="lesson-section-mark" aria-hidden="true">02</span>
                        </div>
                        <div class="lesson-topic-grid">
                            <div class="lesson-topic-card">
                                <span class="lesson-topic-number">A</span>
                                <h3>Key Ideas</h3>
                                <p>Important concepts and explanations will appear here.</p>
                            </div>
                            <div class="lesson-topic-card">
                                <span class="lesson-topic-number">B</span>
                                <h3>Examples</h3>
                                <p>Illustrations and examples for this topic will appear here.</p>
                            </div>
                            <div class="lesson-topic-card">
                                <span class="lesson-topic-number">C</span>
                                <h3>Applications</h3>
                                <p>Related activities and real-world applications will appear here.</p>
                            </div>
                        </div>
                    </section>

                    <section class="content-section lesson-review">
                        <p class="lesson-section-kicker">03 / REMEMBER</p>
                        <h2>Key Takeaways</h2>
                        <p>Use this space for a short summary of the most important points in the lesson.</p>
                    </section>

                    <nav class="lesson-bottom-nav" aria-label="Lesson navigation">
                        ${previousLesson}
                        ${nextLesson}
                    </nav>
                </article>
            </main>
        </section>
    `;
}
