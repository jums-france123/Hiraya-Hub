import { navigate } from "../js/router.js";

import { register } from "../services/auth.js";

export default function RegisterPage() {

    setTimeout(() => {

        initializeRegisterPage();

    }, 0);

    return `
        <div class="auth-page">

            <div class="auth-left">

                <h1>
                    Hi!! New here??<br>
                    Welcome to<br>
                    Hiraya Hub !!
                </h1>

                <h2>
                    We're glad to meet you...
                </h2>

            </div>

            <div class="auth-divider"></div>

            <div class="auth-right">

                <input
                    type="text"
                    id="username"
                    placeholder="username"
                    class="auth-input"
                    autocomplete="username"
                    maxlength="30"
                    required
                >

                <input
                    type="email"
                    id="email"
                    placeholder="email"
                    class="auth-input"
                    autocomplete="email"
                    required
                >

                <div class="password-container">

                    <input
                        type="password"
                        id="password"
                        placeholder="enter a password"
                        class="auth-input"
                        autocomplete="new-password"
                        required
                    >

                    <i
                        class="fa-solid fa-eye-slash password-toggle"
                        data-target="password"
                    ></i>

                </div>

                <div class="password-container">

                    <input
                        type="password"
                        id="confirm-password"
                        placeholder="re-enter password"
                        class="auth-input"
                        autocomplete="new-password"
                        required
                    >

                    <i
                        class="fa-solid fa-eye-slash password-toggle"
                        data-target="confirm-password"
                    ></i>

                </div>

                <button
                    class="auth-btn"
                    id="create-account-btn"
                    type="button"
                >
                    create account
                </button>

                <div
                    id="validation-errors"
                    class="validation-errors"
                    role="alert"
                    aria-live="polite"
                ></div>

                <div class="auth-links">
                    <span>Already have an account?</span>
                    <span
                        id="login-link"
                        class="create-account"
                        role="button"
                        tabindex="0"
                    >
                        Log in →
                    </span>
                </div>

            </div>

        </div>
    `;
}

function initializeRegisterPage() {

    const createBtn =
        document.getElementById("create-account-btn");

    const toggles =
        document.querySelectorAll(".password-toggle");

    toggles.forEach(toggle => {

        toggle.addEventListener("click", () => {

            const target =
                document.getElementById(toggle.dataset.target);

            if (!target) return;

            const isPassword = target.type === "password";
            target.type = isPassword ? "text" : "password";

            toggle.classList.toggle("fa-eye", isPassword);
            toggle.classList.toggle("fa-eye-slash", !isPassword);

        });

    });

    createBtn?.addEventListener("click", submitRegistration);

    const loginLink = document.getElementById("login-link");

    loginLink?.addEventListener("click", () => navigate("/login"));
    loginLink?.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            navigate("/login");
        }
    });

}

function showMessages(messages, type = "error") {

    const messageBox =
        document.getElementById("validation-errors");

    if (!messageBox) return;

    messageBox.replaceChildren();

    messages.forEach(message => {
        const paragraph = document.createElement("p");
        paragraph.textContent = message;
        messageBox.appendChild(paragraph);
    });

    messageBox.classList.toggle("show", messages.length > 0);
    messageBox.classList.toggle("success", type === "success");
}

async function submitRegistration() {

    const createBtn =
        document.getElementById("create-account-btn");

    const username =
        document.getElementById("username").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value;

    const confirmPassword =
        document.getElementById("confirm-password").value;

    const errors = [];

    if (!username) {
        errors.push("Username is required.");
    } else if (username.length < 3) {
        errors.push("Username must be at least 3 characters long.");
    }

    if (!email) {
        errors.push("Email address is required.");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Please enter a valid email address.");
    }

    if (password.length < 6) {
        errors.push("Password must be at least 6 characters long.");
    }

    if (!/\d/.test(password)) {
        errors.push("Password must contain at least one number.");
    }

    if (!/[A-Z]/.test(password)) {
        errors.push("Password must contain at least one uppercase letter.");
    }

    if (!/[a-z]/.test(password)) {
        errors.push("Password must contain at least one lowercase letter.");
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        errors.push("Password must contain at least one special character.");
    }

    if (password !== confirmPassword) {
        errors.push("Passwords do not match.");
    }

    if (errors.length) {
        showMessages(errors);
        return;
    }

    showMessages([]);

    createBtn.disabled = true;
    createBtn.textContent = "creating account...";

    try {

        const data = await register(email, password, username);

        if (data.session) {
            showMessages(
                ["Your account has been created. You are now signed in."],
                "success"
            );

            navigate("/");
            return;
        }

        showMessages(
            [
                "Your account has been created successfully.",
                "Please check your email and click the confirmation link before logging in."
            ],
            "success"
        );

        createBtn.textContent = "account created";

    } catch (error) {

        showMessages([
            error?.message || "We couldn't create your account. Please try again."
        ]);

        createBtn.disabled = false;
        createBtn.textContent = "create account";

    }

}
