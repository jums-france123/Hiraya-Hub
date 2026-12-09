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
