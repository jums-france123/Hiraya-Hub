import { navigate } from "../js/router.js";
import { getSession, updateRecoveredPassword } from "../services/auth.js";

export default function ResetPasswordPage() {
    setTimeout(initializeResetPasswordPage, 0);

    return \`
        <div class="auth-page">
            <div class="auth-left">
                <h1>Choose a<br>New Password</h1>
                <h2>Let's get you back to learning...</h2>
            </div>

            <div class="auth-divider"></div>

            <div class="auth-right">
                <p class="reset-password-intro">Enter and confirm your new password.</p>
                <input
                    id="new-password"
                    class="auth-input"
                    type="password"
                    autocomplete="new-password"
                    placeholder="New password"
                    minlength="8"
                    required
                >
                <input
                    id="confirm-new-password"
                    class="auth-input"
                    type="password"
                    autocomplete="new-password"
                    placeholder="Confirm new password"
                    minlength="8"
                    required
                >
                <div id="reset-password-status" class="auth-status" role="status" aria-live="polite">
                    Verifying your password-reset link...
                </div>
                <button id="save-new-password-btn" class="auth-btn" type="button" disabled>
                    Update Password
                </button>
                <button id="back-to-login-btn" class="forgot-password" type="button">
                    Back to Log In
                </button>
            </div>
        </div>
    \`;
}

async function initializeResetPasswordPage() {
    const status = document.getElementById("reset-password-status");
    const submit = document.getElementById("save-new-password-btn");
    const back = document.getElementById("back-to-login-btn");

    back?.addEventListener("click", () => navigate("/login"));

    try {
        const session = await getSession();
        if (!session) {
            status.textContent = "This password-reset link is invalid or has expired. Return to Log In and request a new link.";
            status.className = "auth-status error";
            return;
        }

        status.textContent = "Your reset link is verified. Choose a new password.";
        status.className = "auth-status success";
        submit.disabled = false;
        submit.addEventListener("click", saveNewPassword);
    } catch (error) {
        status.textContent = error?.message || "Unable to verify this reset link.";
        status.className = "auth-status error";
    }
}

async function saveNewPassword() {
    const password = document.getElementById("new-password")?.value || "";
    const confirmation = document.getElementById("confirm-new-password")?.value || "";
    const status = document.getElementById("reset-password-status");
    const button = document.getElementById("save-new-password-btn");

    if (password.length < 8) {
        status.textContent = "Your new password must be at least 8 characters long.";
        status.className = "auth-status error";
        return;
    }

    if (password !== confirmation) {
        status.textContent = "The passwords do not match.";
        status.className = "auth-status error";
        return;
    }

    button.disabled = true;
    button.textContent = "Updating...";

    try {
        await updateRecoveredPassword(password);
        status.textContent = "Your password has been updated successfully. You can now continue using Hiraya Hub.";
        status.className = "auth-status success";
        button.textContent = "Password Updated";
        button.disabled = true;
        document.getElementById("new-password").value = "";
        document.getElementById("confirm-new-password").value = "";
    } catch (error) {
        status.textContent = error?.message || "Unable to update your password. Please request a new reset link.";
        status.className = "auth-status error";
        button.disabled = false;
        button.textContent = "Update Password";
    }
}
