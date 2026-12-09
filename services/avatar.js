import { supabase } from "./supabase.js";

const AVATAR_BUCKET = "avatars";
const MAX_AVATAR_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp"
};

/** Upload a profile image to the user-owned folder in Supabase Storage. */
export async function uploadProfileAvatar(file) {
    if (!file || !ALLOWED_TYPES[file.type]) {
        throw new Error("Choose a JPG, PNG, or WEBP image.");
    }
    if (file.size > MAX_AVATAR_SIZE) {
        throw new Error("Profile pictures must be 5 MB or smaller.");
    }

    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError) throw userError;
    const user = userData.user;
    if (!user) throw new Error("Please log in before uploading a profile picture.");

    const previousPath = user.user_metadata?.avatar_path;
    const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ALLOWED_TYPES[file.type]}`;
    const filePath = `${user.id}/${uniqueName}`;

    const { error: uploadError } = await supabase.storage
        .from(AVATAR_BUCKET)
        .upload(filePath, file, {
            cacheControl: "3600",
            contentType: file.type,
            upsert: false
        });
    if (uploadError) {
        if (uploadError.message?.toLowerCase().includes("bucket")) {
            throw new Error("Profile photo storage is not configured yet. Please contact the site administrator.");
        }
        throw uploadError;
    }

    const { data: publicData } = supabase.storage
        .from(AVATAR_BUCKET)
        .getPublicUrl(filePath);
    const avatarUrl = publicData.publicUrl;

    const { data: updatedData, error: updateError } = await supabase.auth.updateUser({
        data: {
            ...(user.user_metadata || {}),
            avatar_url: avatarUrl,
            avatar_path: filePath
        }
    });
    if (updateError) {
        await supabase.storage.from(AVATAR_BUCKET).remove([filePath]);
        throw updateError;
    }

    // Remove the previous image only when it belongs to this user's avatar folder.
    if (previousPath && previousPath.startsWith(`${user.id}/`) && previousPath !== filePath) {
        const { error: cleanupError } = await supabase.storage
            .from(AVATAR_BUCKET)
            .remove([previousPath]);
        if (cleanupError) console.warn("Old profile image could not be removed.", cleanupError);
    }

    return {
        url: updatedData.user?.user_metadata?.avatar_url || avatarUrl,
        path: filePath
    };
}
