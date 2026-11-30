import { navigate } from "../js/router.js";

export default function LoginPage() {

    // Allow click events after render
    setTimeout(() => {

        const registerLink =
            document.getElementById(
                "register-link"
            );

        if (registerLink) {

            registerLink.addEventListener(
                "click",
                () => {

                    navigate("/register");

                }
            );

        }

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
                    type="text"
                    id="username"
                    placeholder="username"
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

                <button class="auth-btn">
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
                    class="oauth-btn google-btn"
                >
                    <i class="fa-brands fa-google"></i>

                    Google
                </button>

                <button
                    class="oauth-btn facebook-btn"
                >
                    <i class="fa-brands fa-facebook"></i>

                    Facebook
                </button>

            </div>

        </div>
    `;
}