import { navigate } from "../js/router.js";

import {
    login,
    loginWithGoogle,
    loginWithFacebook
}
from "../services/auth.js";

export default function LoginPage() {

    setTimeout(() => {

        initializeLoginPage();

    }, 0);

    return `
        <div class="auth-page">

            <div class="auth-left">

                <h1>
                    Hello,<br>
                    Welcome Back<br>
                    to Hiraya Hub !!!
                </h1>

                <h2>
                    We're glad to see you again....
                </h2>

            </div>

            <div class="auth-divider"></div>

            <div class="auth-right">

                <input
                    type="email"
                    id="email"
                    placeholder="email"
                    class="auth-input"
                >

                <input
                    type="password"
                    id="password"
                    placeholder="password"
                    class="auth-input"
                >

                <div class="forgot-password">
                    forgot password?
                </div>

                <button
                    class="auth-btn"
                    id="login-btn"
                >
                    log In
                </button>

                <div class="auth-links">

                    <span>
                        Don't have an account yet?
                    </span>

                    <span
                        id="register-link"
                        class="create-account"
                    >
                        Create an Account? →
                    </span>

                </div>

                <div class="auth-separator">

                    <div class="line"></div>

                    <span>or</span>

                    <div class="line"></div>

                </div>

                <div class="auth-using">
                    log in using
                </div>

                <button
                    id="google-btn"
                    class="oauth-btn google-btn"
                >
                    <i class="fa-brands fa-google"></i>
                    Google
                </button>

                <button
                    id="facebook-btn"
                    class="oauth-btn facebook-btn"
                >
                    <i class="fa-brands fa-facebook"></i>
                    Facebook
                </button>

            </div>

        </div>
    `;
}

function initializeLoginPage() {

    // Register Link
    document
        .getElementById("register-link")
        ?.addEventListener(
            "click",
            () => {
                navigate("/register");
            }
        );

    // Email Login
    document
        .getElementById("login-btn")
        ?.addEventListener(
            "click",
            attemptLogin
        );

    // Google Login
    document
        .getElementById("google-btn")
        ?.addEventListener(
            "click",
            async () => {

                try {

                    await loginWithGoogle();

                } catch(error) {

                    alert(
                        error.message
                    );

                }

            }
        );

    // Facebook Login
    document
        .getElementById("facebook-btn")
        ?.addEventListener(
            "click",
            async () => {

                try {

                    await loginWithFacebook();

                } catch(error) {

                    alert(
                        error.message
                    );

                }

            }
        );

}

async function attemptLogin() {

    const email =
        document
            .getElementById("email")
            .value
            .trim();

    const password =
        document
            .getElementById("password")
            .value;

    if (!email || !password) {

        alert(
            "Please enter your email and password."
        );

        return;
    }

    try {

        await login(
            email,
            password
        );

        alert(
            "Login Successful!"
        );

        navigate("/");

    }

    catch(error) {

        alert(
            error.message
        );

    }

}