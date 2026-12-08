import { lessons } from "../data/lessons.js";

export function LessonPage(subject = "biology", lessonIndex = 0) {

    const course = lessons[subject];

    if (!course) {
        return `
            <section class="lesson-page">
                <h1>Lesson Not Found</h1>
            </section>
        `;
    }

    lessonIndex = Number(lessonIndex);

    const currentLesson =
        course.lessons[lessonIndex] ??
        course.lessons[0];

    const sidebarLessons = course.lessons
        .map((lesson, index) => `
            <a
                href="/lesson/${subject}/${index}"
                class="lesson-link ${
                    index === lessonIndex
                        ? "active"
                        : ""
                }"
            >
                L${index + 1}: ${lesson}
            </a>
        `)
        .join("");

    return `
        <section class="lesson-page">

            <!-- SIDEBAR -->

            <aside class="lesson-sidebar">

                <h1 class="subject-title">
                    ${course.title}
                </h1>

                <div class="lesson-card">

                    <h2>
                        Lesson ${lessonIndex + 1}
                    </h2>

                    <h3>
                        ${currentLesson}
                    </h3>

                    <hr>

                    ${sidebarLessons}

                    <hr>

                    <div class="did-you-know">

                        <h4>
                            Did You Know?
                        </h4>

                        <ul>
                            <li>
                                Placeholder fun fact for
                                ${course.title}.
                            </li>
                        </ul>

                    </div>

                </div>

            </aside>

            <!-- MAIN CONTENT -->

            <main class="lesson-content">

                <div class="lesson-banner">

                    <img
                        src="/assets/images/Science/lesson-1/biology-thumb.png"
                        alt="${currentLesson}"
                    >

                </div>

                <section class="content-section">

                    <h2>
                        What is ${currentLesson}?
                    </h2>

                    <ul>

                        <li>
                            Placeholder explanation for
                            ${currentLesson}.
                        </li>

                        <li>
                            Replace this content with your
                            actual lesson content later.
                        </li>

                        <li>
                            This layout is shared by all
                            Hiraya Hub lessons.
                        </li>

                    </ul>

                </section>

                <section class="content-section">

                    <h2>
                        Main Concepts
                    </h2>

                    <div class="topic-grid">

                        <div class="topic-card">

                            <img
                                src="/assets/images/placeholder.jpg"
                                alt="${currentLesson}"
                            >

                        </div>

                    </div>

                </section>

            </main>

        </section>
    `;
}
