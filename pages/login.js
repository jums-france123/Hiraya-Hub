import { login } from "../services/auth.js";

async function handleLogin() {
    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    try {
        const user = await login(email, password);
        console.log(user);
    } catch (error) {
        alert(error.message);
    }
}