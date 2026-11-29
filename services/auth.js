import { supabase } from "./supabase.js";

export async function login(email, password) {
    const { data, error } =
        await supabase.auth.signInWithPassword({
            email,
            password
        });

    if (error) throw error;

    return data;
}

// Google Login
export async function loginWithGoogle() {
    const { data, error } =
        await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: window.location.origin
            }
        });

    if (error) throw error;

    return data;
}

// Facebook Login
export async function loginWithFacebook() {
    const { data, error } =
        await supabase.auth.signInWithOAuth({
            provider: "facebook",
            options: {
                redirectTo: window.location.origin
            }
        });

    if (error) throw error;

    return data;
}

// Logout
export async function logout() {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;
}

// Get Current User
export async function getCurrentUser() {
    const { data, error } =
        await supabase.auth.getUser();

    if (error) throw error;

    return data.user;
}