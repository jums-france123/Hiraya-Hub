import { supabase }
from "./supabase.js";

export async function
deleteCurrentUser() {

    const {
        data: { session }
    } =
    await supabase.auth
        .getSession();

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
   REGISTER
========================= */

export async function register(
    email,
    password
) {

    const {
        data,
        error
    } = await supabase.auth.signUp({

        email,
        password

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