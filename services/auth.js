import { supabase }
from "./supabase.js";

export async function
deleteCurrentUser() {

    const {
        data: { session }
    } =
    await supabase.auth
        .getSession();

    if (!session) {
        throw new Error("You must be logged in to delete your account.");
    }

    const response =
        await fetch(

            `${SUPABASE_URL}/functions/v1/delete-user`,

            {
                method: "POST",

                headers: {

                    Authorization:
                        `Bearer ${session.access_token}`

                }

            }
        );

    if (
        !response.ok
    ) {
        throw new Error(
            "Delete failed"
        );
    }

    return await response.json();
}

/* =========================
   CHANGE PASSWORD
========================= */

export async function changePassword(currentPassword, newPassword) {
    const user = await getCurrentUser();

    if (!user) {
        throw new Error("Please log in before changing your password.");
    }

    const providers = user.app_metadata?.providers || [];
    const usesEmailPassword = user.app_metadata?.provider === "email" || providers.includes("email");

    const attributes = { password: newPassword };

    // Supabase validates this against the signed-in user's existing password.
    if (usesEmailPassword) {
        if (!currentPassword) {
            throw new Error("Enter your current password to continue.");
        }
        attributes.current_password = currentPassword;
    }

    const { error } = await supabase.auth.updateUser(attributes);

    if (error) {
        if (/reauthentication_needed|reauthentication/i.test(error.message || "")) {
            throw new Error("For security, please sign out, sign back in, and then try changing your password again.");
        }
        if (/current.*password|password.*current|invalid.*credentials/i.test(error.message || "")) {
            throw new Error("Your current password is incorrect. Please check it and try again.");
        }
        throw error;
    }

    return true;
}

/* =========================
   REGISTER
========================= */

export async function register(
    email,
    password,
    username
) {

    const {
        data,
        error
    } = await supabase.auth.signUp({

        email,
        password,

        options: {
            data: {
                username
            },

            emailRedirectTo:
                window.location.origin
        }

    });

    if (error) {

        throw error;

    }

    return data;

}

/* =========================
   LOGIN
========================= */

export async function login(
    email,
    password
) {

    const {
        data,
        error
    } =
    await supabase.auth
        .signInWithPassword({

            email,
            password

        });

    if (error) {

        throw error;

    }

    return data;

}

/* =========================
   GOOGLE LOGIN
========================= */

export async function loginWithGoogle() {

    const {
        data,
        error
    } =
    await supabase.auth
        .signInWithOAuth({

            provider: "google",

            options: {

                redirectTo:
                    window.location.origin

            }

        });

    if (error) {

        throw error;

    }

    return data;

}

/* =========================
   FACEBOOK LOGIN
========================= */

export async function loginWithFacebook() {

    const {
        data,
        error
    } =
    await supabase.auth
        .signInWithOAuth({

            provider: "facebook",

            options: {

                redirectTo:
                    window.location.origin

            }

        });

    if (error) {

        throw error;

    }

    return data;

}

/* =========================
   LOGOUT
========================= */

export async function logout() {

    const { error } =
        await supabase.auth.signOut();

    if (error) {
        throw error;
    }
}

/* =========================
   CURRENT USER
========================= */

export async function getCurrentUser() {

    const {
        data,
        error
    } =
    await supabase.auth.getUser();

    if (
        error?.name ===
        "AuthSessionMissingError"
    ) {
        return null;
    }

    if (error) {
        throw error;
    }

    return data.user;
}

/* =========================
   CURRENT SESSION
========================= */

export async function getSession() {

    const {
        data,
        error
    } =
    await supabase.auth
        .getSession();

    if (error) {

        throw error;

    }

    return data.session;

}


/* =========================
   PASSWORD RECOVERY
========================= */

export async function requestPasswordReset(email) {
    const normalizedEmail = String(email || "").trim();

    if (!normalizedEmail) {
        throw new Error("Enter your email address first.");
    }

    const { error } = await supabase.auth.resetPasswordForEmail(
        normalizedEmail,
        {
            redirectTo: \`\${window.location.origin}/reset-password\`
        }
    );

    if (error) throw error;
    return true;
}

export async function updateRecoveredPassword(newPassword) {
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();

    if (sessionError) throw sessionError;
    if (!session) {
        throw new Error("This password-reset link is invalid or has expired. Please request a new one.");
    }

    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
    return true;
}
