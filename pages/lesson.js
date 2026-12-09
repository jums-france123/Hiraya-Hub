import { lessons } from "../data/lessons.js";
import { lessonContent, lessonSources } from "../data/lesson-content.js";
import { lessonIllustrations } from "../data/lesson-illustrations.js";

const wrapDiagramLabel = (value, maxChars = 14) => {
    const words = String(value).trim().split(/\s+/).filter(Boolean);
    const lines = [];
    let line = "";

    for (const originalWord of words) {
        // Split unusually long words so they cannot spill into a neighboring card.
        const chunks = originalWord.match(new RegExp(`.{1,${maxChars}}`, "g")) || [originalWord];
        for (const word of chunks) {
            const candidate = line ? `${line} ${word}` : word;
            if (candidate.length > maxChars && line) {
                lines.push(line);
                line = word;
            } else {
                line = candidate;
            }
        }
    }

    if (line) lines.push(line);
    return lines;
};

const renderFlowDiagram = (steps, variant = "main") => {
    const items = steps || [];
    if (!items.length) return "";

    const count = items.length;
    const cardWidth = count > 5 ? 132 : count > 4 ? 150 : 174;
    const gap = count > 5 ? 24 : 34;
    const total = count * cardWidth + (count - 1) * gap;
    const start = (960 - total) / 2;
    const y = variant === "zoom" ? 38 : 48;
    const height = variant === "zoom" ? 126 : 132;
    const maxChars = cardWidth <= 132 ? 12 : cardWidth <= 150 ? 14 : 17;
    const fontSize = cardWidth <= 132 ? 14 : cardWidth <= 150 ? 15 : 16;

    const nodes = items.map((label, i) => {
        const x = start + i * (cardWidth + gap);
        const lines = wrapDiagramLabel(label, maxChars);
        const lineHeight = 18;
        const textHeight = Math.max(0, lines.length - 1) * lineHeight;
        const firstLineY = y + height / 2 - textHeight / 2 + 5;
        const text = lines.map((line, lineIndex) =>
            `<tspan x="${x + cardWidth / 2}" dy="${lineIndex === 0 ? 0 : lineHeight}">${escapeHTML(line)}</tspan>`
        ).join("");
        const arrow = i < count - 1
            ? `<path class="lesson-diagram-arrow" d="M ${x + cardWidth + 4} ${y + height / 2} h ${gap - 12} m -7 -6 l 7 6 -7 6" />`
            : "";

        return `<g class="lesson-diagram-node">
            <rect x="${x}" y="${y}" width="${cardWidth}" height="${height}" rx="16" />
            <circle cx="${x + 20}" cy="${y + 20}" r="11" />
            <text class="lesson-diagram-number" x="${x + 20}" y="${y + 24}">${i + 1}</text>
            <text class="lesson-diagram-label" x="${x + cardWidth / 2}" y="${firstLineY}" text-anchor="middle" style="font-size:${fontSize}px">${text}</text>
        </g>${arrow}`;
    }).join("");

    const svgHeight = variant === "zoom" ? 204 : 220;
    return `<svg class="lesson-diagram-svg lesson-diagram-svg--${variant}" viewBox="0 0 960 ${svgHeight}" role="img" aria-label="${escapeHTML(items.join(" then "))}">
        <line class="lesson-diagram-baseline" x1="30" y1="${svgHeight - 16}" x2="930" y2="${svgHeight - 16}" />
        ${nodes}
    </svg>`;
};

const renderLessonIllustration = (visual, variant = "main") => {
    if (!visual) return "";
    const heading = variant === "zoom" ? visual.zoomTitle : visual.title;
    const steps = variant === "zoom" ? visual.zoom : visual.steps;
    const caption = variant === "zoom" ? "Follow each stage to see how the idea works." : visual.caption;
    return `<figure class="lesson-visual lesson-visual--${variant}">
        <figcaption><span class="lesson-visual-eyebrow">${variant === "zoom" ? "CONCEPT BREAKDOWN" : "VISUAL GUIDE"}</span>
            <h3>${escapeHTML(heading)}</h3><p>${escapeHTML(caption)}</p></figcaption>
        ${variant === "main" ? `<div class="lesson-photo-panel" data-topic-photo>
            <div class="lesson-photo-frame">
                <img data-topic-image="${escapeHTML(heading)}" alt="${escapeHTML(heading)}" loading="lazy" decoding="async">
            </div>
            <div class="lesson-photo-credit"><span>TOPIC IMAGE</span><a data-topic-image-source target="_blank" rel="noopener noreferrer">View image source</a></div>
        </div>` : ""}
        <div class="lesson-diagram-scroll">${renderFlowDiagram(steps, variant)}</div>
        <p class="lesson-visual-hint">Use the image to recognize the topic, then follow the diagram to understand how its parts or stages connect.</p>
    </figure>`;
};


const subjectKeys = { "earth-science": "earthScience", earthScience: "earthScience" };
const subjectSlugs = { earthScience: "earth-science" };
const subjectAccents = {
    biology: "#236d52", earthScience: "#315f79", astronomy: "#713d78",
    algebra: "#146c72", geometry: "#98752c", statistics: "#4b4b83",
    html: "#b9542c", css: "#315fc3", javascript: "#8b7410"
};

const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);

export function LessonPage(subject = "biology", lessonIndex = 0) {
    const subjectKey = subjectKeys[subject] || subject;
    const course = lessons[subjectKey];

    if (!course) {
        return `<section class="lesson-page lesson-page--not-found"><div class="lesson-not-found">
            <p class="lesson-eyebrow">HIRAYA HUB</p><h1>Lesson not found</h1>
            <p>We couldn't find this subject. Return to the subject list and choose a lesson.</p>
            <a href="/" data-lesson-route>Back to Home <span aria-hidden="true">→</span></a>
        </div></section>`;
    }

    const index = Number(lessonIndex);
    const currentLesson = course.lessons[index];
    if (!Number.isInteger(index) || index < 0 || !currentLesson) {
        return `<section class="lesson-page lesson-page--not-found"><div class="lesson-not-found">
            <p class="lesson-eyebrow">${escapeHTML(course.category)}</p><h1>Lesson not found</h1>
            <p>This lesson number isn't available in ${escapeHTML(course.title)}.</p>
            <a href="/${subjectSlugs[subjectKey] || subjectKey}" data-lesson-route>Back to ${escapeHTML(course.title)} <span aria-hidden="true">→</span></a>
        </div></section>`;
    }

    const detail = lessonContent[subjectKey]?.[index];
    const visual = lessonIllustrations[subjectKey]?.[index];
    if (!detail) {
        return `<section class="lesson-page lesson-page--not-found"><div class="lesson-not-found">
            <h1>Lesson content unavailable</h1><p>Content for this lesson has not been added yet.</p>
        </div></section>`;
    }

    const slug = subjectSlugs[subjectKey] || subjectKey;
    const accent = subjectAccents[subjectKey] || "#537b70";
    const safeTitle = escapeHTML(currentLesson);
    const safeCourse = escapeHTML(course.title);
    const safeCategory = escapeHTML(course.category);

    const sidebarLessons = course.lessons.map((item, lessonNumber) => {
        const active = lessonNumber === index;
        return `<a class="lesson-link ${active ? "active" : ""}" href="/lesson/${slug}/${lessonNumber}"
            data-lesson-route ${active ? 'aria-current="page"' : ""}>
            <span class="lesson-link-number">L${lessonNumber + 1}</span>
            <span class="lesson-link-title">${escapeHTML(item)}</span>
            ${active ? '<span class="lesson-link-indicator" aria-hidden="true">●</span>' : ""}
        </a>`;
    }).join("");

    const concepts = detail.concepts.map((item, i) => `<div class="lesson-topic-card">
        <span class="lesson-topic-number">${String.fromCharCode(65 + i)}</span>
        <div class="lesson-concept-image" data-concept-image data-concept-title="${escapeHTML(item.title)}" data-concept-text="${escapeHTML(item.text)}" data-lesson-title="${safeTitle}">
            <img alt="${escapeHTML(item.title)} visual reference" loading="lazy" decoding="async">
            <a class="lesson-concept-source" data-concept-source target="_blank" rel="noopener noreferrer">View image source</a>
        </div>
        <h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.text)}</p>
    </div>`).join("");

    const takeaways = detail.takeaways.map(item => `<li>${escapeHTML(item)}</li>`).join("");
    const sources = detail.refs.map(ref => {
        const source = lessonSources[ref];
        if (!source) return "";
        return `<li><a href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.title)}</a>
            <span class="lesson-source-kind">${escapeHTML(source.kind)}</span></li>`;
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
                    <p class="lesson-index-title">LESSON CONTENTS</p>${sidebarLessons}
                </nav>
                <div class="lesson-guide"><span class="lesson-guide-icon" aria-hidden="true">✦</span>
                    <div><h2>Study at your pace</h2><p>Choose any lesson from this list. Your current lesson is highlighted.</p></div>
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
                        <p>${escapeHTML(detail.overview)}</p>
                    </section>

                    ${renderLessonIllustration(visual)}

                    <section class="content-section">
                        <div class="lesson-section-heading"><div>
                            <p class="lesson-section-kicker">01 / GO DEEPER</p><h2>Core Concepts</h2>
                        </div><span class="lesson-section-mark" aria-hidden="true">01</span></div>
                        <div class="lesson-topic-grid">${concepts}</div>
                        ${renderLessonIllustration(visual, "zoom")}
                    </section>

                    <section class="content-section lesson-example">
                        <p class="lesson-section-kicker">02 / SEE IT IN ACTION</p>
                        <h2>Example</h2><p>${escapeHTML(detail.example)}</p>
                    </section>

                    <section class="content-section lesson-review">
                        <p class="lesson-section-kicker">03 / REMEMBER</p><h2>Key Takeaways</h2>
                        <ul class="lesson-takeaways">${takeaways}</ul>
                    </section>

                    <section class="content-section lesson-sources">
                        <p class="lesson-section-kicker">FURTHER READING</p><h2>Sources and References</h2>
                        <p class="lesson-sources-note">Sources are linked so you can check the evidence and explore the topic further. Technical lessons also cite the standards that define browser behavior.</p>
                        <ul>${sources}</ul>
                    </section>

                    <nav class="lesson-bottom-nav" aria-label="Lesson navigation">${previousLesson}${nextLesson}</nav>
                </article>
            </main>
        </section>
    `;
}
