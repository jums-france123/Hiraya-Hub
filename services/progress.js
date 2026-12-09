import { supabase } from "./supabase.js";

/**
 * Progress is stored in the signed-in user's Supabase Auth metadata.
 * Each course stores an array of zero-based lesson indexes that the user
 * explicitly marked as complete.
 */
export async function getLearningProgress() {
    const { data, error } = await supabase.auth.getUser();

    if (error?.name === "AuthSessionMissingError") {
        return {};
    }

    if (error) throw error;

    const progress = data.user?.user_metadata?.learning_progress;
    return progress && typeof progress === "object" && !Array.isArray(progress)
        ? progress
        : {};
}

export async function markLessonComplete(subject, lessonIndex) {
    const { data, error } = await supabase.auth.getUser();

    if (error) throw error;
    if (!data.user) {
        throw new Error("Please log in to save your learning progress.");
    }

    if (!subject || !Number.isInteger(lessonIndex) || lessonIndex < 0) {
        throw new Error("Invalid lesson progress information.");
    }

    const metadata = data.user.user_metadata || {};
    const currentProgress = metadata.learning_progress || {};
    const existing = Array.isArray(currentProgress[subject])
        ? currentProgress[subject].map(Number)
        : [];

    const completed = [...new Set([...existing, lessonIndex])].sort((a, b) => a - b);
    const learning_progress = {
        ...currentProgress,
        [subject]: completed
    };

    const { data: updated, error: updateError } =
        await supabase.auth.updateUser({
            data: {
                ...metadata,
                learning_progress
            }
        });

    if (updateError) throw updateError;

    return updated.user?.user_metadata?.learning_progress || learning_progress;
}


const quizProgressStorageKey = "hiraya-quiz-progress";

function readLocalQuizProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(quizProgressStorageKey) || "{}");
        return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    } catch { return {}; }
}

export async function getQuizProgress(subject) {
    if (!subject) return { answeredCount: 0, score: 0, completed: false };
    const { data, error } = await supabase.auth.getUser();
    if (error && error.name !== "AuthSessionMissingError") throw error;
    const allProgress = data?.user ? (data.user.user_metadata?.quiz_progress || {}) : readLocalQuizProgress();
    const saved = allProgress[subject] || {};
    return {
        answeredCount: Math.max(0, Number(saved.answeredCount) || 0),
        score: Math.max(0, Number(saved.score) || 0),
        completed: saved.completed === true,
        isAuthenticated: Boolean(data?.user)
    };
}

export async function saveQuizProgress(subject, progress) {
    if (!subject) throw new Error("A quiz subject is required.");
    const normalized = {
        answeredCount: Math.max(0, Number(progress.answeredCount) || 0),
        score: Math.max(0, Number(progress.score) || 0),
        completed: progress.completed === true,
        updatedAt: new Date().toISOString()
    };
    const { data, error } = await supabase.auth.getUser();
    if (error && error.name !== "AuthSessionMissingError") throw error;
    if (data?.user) {
        const metadata = data.user.user_metadata || {};
        const quiz_progress = { ...(metadata.quiz_progress || {}), [subject]: normalized };
        const { error: updateError } = await supabase.auth.updateUser({ data: { ...metadata, quiz_progress } });
        if (updateError) throw updateError;
        return normalized;
    }
    const localProgress = readLocalQuizProgress();
    localProgress[subject] = normalized;
    try { localStorage.setItem(quizProgressStorageKey, JSON.stringify(localProgress)); }
    catch { throw new Error("Your browser could not save quiz progress. Check available storage and try again."); }
    return normalized;
}

export async function clearQuizProgress(subject) {
    if (!subject) return;
    const { data, error } = await supabase.auth.getUser();
    if (error && error.name !== "AuthSessionMissingError") throw error;
    if (data?.user) {
        const metadata = data.user.user_metadata || {};
        const quiz_progress = { ...(metadata.quiz_progress || {}) };
        delete quiz_progress[subject];
        const { error: updateError } = await supabase.auth.updateUser({ data: { ...metadata, quiz_progress } });
        if (updateError) throw updateError;
        return;
    }
    const localProgress = readLocalQuizProgress();
    delete localProgress[subject];
    try { localStorage.setItem(quizProgressStorageKey, JSON.stringify(localProgress)); }
    catch (storageError) { console.warn("Hiraya Hub: unable to clear local quiz progress.", storageError); }
}
