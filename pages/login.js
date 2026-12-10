import { navigate } from "../js/router.js";

import {
    login,
    loginWithGoogle,
    loginWithFacebook,
    requestPasswordReset
} from "../services/auth.js";

export default function LoginPage() {
    setTimeout(initializeLoginPage, 0);

    return \`
        <div class="auth-page">
            <div class="auth-left">
                <h1>Hello,<br>Welcome Back<br>to Hiraya Hub !!!</h1>
                <h2>We're glad to see you again....</h2>
            </div>

            <div class="auth-divider"></div>

            <div class="auth-right">
                <input
                    type="email"
                    id="email"
                    placeholder="email"
                    class="auth-input"
                    autocomplete="email"
                >

                <input
                    type="password"
                    id="password"
                    placeholder="password"
                    class="auth-input"
                    autocomplete="current-password"
                >

                <button
                    type="button"
                    class="forgot-password"
                    id="forgot-password-btn"
                >Forgot password?</button>

                <div id="login-status" class="auth-status" role="status" aria-live="polite"></div>

                <button class="auth-btn" id="login-btn" type="button">Log In</button>

                <div class="auth-links">
                    <span>Don't have an account yet?</span>
                    <span id="register-link" class="create-account" role="button" tabindex="0">
                        Create an Account? →
                    </span>
                </div>

                <div class="auth-separator">
                    <div class="line"></div>
                    <span>or</span>
                    <div class="line"></div>
                </div>

                <div class="auth-using">log in using</div>

                <button id="google-btn" class="oauth-btn google-btn" type="button">
                    <i class="fa-brands fa-google"></i> Google
                </button>

                <button id="facebook-btn" class="oauth-btn facebook-btn" type="button">
                    <i class="fa-brands fa-facebook"></i> Facebook
                </button>
            </div>
        </div>
    \`;
}

function initializeLoginPage() {
    document.getElementById("register-link")?.addEventListener("click", () => navigate("/register"));
    document.getElementById("register-link")?.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            navigate("/register");
        }
    });

    document.getElementById("login-btn")?.addEventListener("click", attemptLogin);
    document.getElementById("forgot-password-btn")?.addEventListener("click", sendPasswordReset);

    document.getElementById("google-btn")?.addEventListener("click", async () => {
        try {
            await loginWithGoogle();
        } catch (error) {
            showLoginStatus(error.message || "Google sign-in failed.", "error");
        }
    });

    document.getElementById("facebook-btn")?.addEventListener("click", async () => {
        try {
            await loginWithFacebook();
        } catch (error) {
            showLoginStatus(error.message || "Facebook sign-in failed.", "error");
        }
    });
}

function showLoginStatus(message, type = "error") {
    const status = document.getElementById("login-status");
    if (!status) return;
    status.textContent = message;
    status.className = \`auth-status \${type}\`;
}

async function sendPasswordReset() {
    const emailInput = document.getElementById("email");
    const button = document.getElementById("forgot-password-btn");
    const email = emailInput?.value.trim();

    if (!email) {
        showLoginStatus("Enter your email address above, then select Forgot password.");
        emailInput?.focus();
        return;
    }

    button.disabled = true;
    button.textContent = "Sending reset link...";

    try {
        await requestPasswordReset(email);
        showLoginStatus(
            "If an account exists for that email, a password-reset link has been sent. Check your inbox and spam folder.",
            "success"
        );
    } catch (error) {
        showLoginStatus(error?.message || "Unable to send the reset email. Please try again.");
    } finally {
        button.disabled = false;
        button.textContent = "Forgot password?";
    }
}

async function attemptLogin() {
    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value;

    if (!email || !password) {
        showLoginStatus("Please enter your email and password.");
        return;
    }

    const button = document.getElementById("login-btn");
    button.disabled = true;
    button.textContent = "Logging in...";

    try {
        await login(email, password);
        showLoginStatus("Login successful!", "success");
        navigate("/");
    } catch (error) {
        showLoginStatus(error?.message || "Unable to log in. Please try again.");
    } finally {
        button.disabled = false;
        button.textContent = "Log In";
    }
}
