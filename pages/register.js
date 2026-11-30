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
                >

                <div class="password-container">

                    <input
                        type="password"
                        id="password"
                        placeholder="enter a password"
                        class="auth-input"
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
                    >

                    <i
                        class="fa-solid fa-eye-slash password-toggle"
                        data-target="confirm-password"
                    ></i>

                </div>

                <button
                    class="auth-btn"
                    id="create-account-btn"
                >
                    create account
                </button>

                <div
                    id="validation-errors"
                    class="validation-errors"
                ></div>

            </div>

        </div>
    `;
}

function initializeRegisterPage() {

    const createBtn =
        document.getElementById(
            "create-account-btn"
        );

    const toggles =
        document.querySelectorAll(
            ".password-toggle"
        );

    // Password Eye Toggle

    toggles.forEach(toggle => {

        toggle.addEventListener(
            "click",
            () => {

                const target =
                    document.getElementById(
                        toggle.dataset.target
                    );

                if (
                    target.type === "password"
                ) {

                    target.type = "text";

                    toggle.classList.remove(
                        "fa-eye-slash"
                    );

                    toggle.classList.add(
                        "fa-eye"
                    );

                } else {

                    target.type = "password";

                    toggle.classList.remove(
                        "fa-eye"
                    );

                    toggle.classList.add(
                        "fa-eye-slash"
                    );

                }

            }
        );

    });

    // Validation

    createBtn.addEventListener(
        "click",
        validateForm
    );

}

function validateForm() {

    const username =
        document
            .getElementById(
                "username"
            )
            .value
            .trim();

    const password =
        document
            .getElementById(
                "password"
            )
            .value;

    const confirmPassword =
        document
            .getElementById(
                "confirm-password"
            )
            .value;

    const errors = [];

    if (!username) {

        errors.push(
            "* username is required"
        );

    }

    if (!/\d/.test(password)) {

        errors.push(
            "* password must have at least one number"
        );

    }

    if (!/[A-Z]/.test(password)) {

        errors.push(
            "* password must have uppercase"
        );

    }

    if (!/[a-z]/.test(password)) {

        errors.push(
            "* password must have lowercase"
        );

    }

    if (
        !/[!@#$%^&*(),.?":{}|<>]/.test(
            password
        )
    ) {

        errors.push(
            "* password must have at least one unique character"
        );

    }

    if (
        password !== confirmPassword
    ) {

        errors.push(
            "* password mismatched"
        );

    }

    const errorBox =
        document.getElementById(
            "validation-errors"
        );

    if (errors.length > 0) {

        errorBox.innerHTML =
            errors
                .map(
                    error =>
                    `<p>${error}</p>`
                )
                .join("");

        errorBox.classList.add(
            "show"
        );

        return;
    }

    errorBox.classList.remove(
        "show"
    );

    errorBox.innerHTML = "";

    alert(
        "Validation Passed ✅"
    );

    /*
        SUPABASE REGISTER
        WILL GO HERE LATER
    */

}