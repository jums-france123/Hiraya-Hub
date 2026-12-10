import {
    getCurrentUser,
    logout,
    changePassword
}
from "../services/auth.js";

import { lessons } from "../data/lessons.js";
import { getLearningProgress } from "../services/progress.js";
import { quizSections } from "../data/quiz-data.js";
import { uploadProfileAvatar } from "../services/avatar.js";

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function renderAchievementCards(progress = {}, quizProgress = {}) {
    const groups = [
        { title: "SCIENCE", courses: ["biology", "earthScience", "astronomy"], icons: ["🧬", "🧠", "🚀"] },
        { title: "MATH", courses: ["algebra", "geometry", "statistics"], icons: ["[x]", "△", "◔"] },
        { title: "WEB DEV", courses: ["html", "css", "javascript"], icons: ["HTML", "CSS", "JS"] }
    ];

    return groups.map((group, groupIndex) => {
        const cards = group.courses.map((courseKey, courseIndex) => {
            const course = lessons[courseKey];
            const completed = new Set(
                (Array.isArray(progress[courseKey]) ? progress[courseKey] : [])
                    .map(Number)
                    .filter(index => Number.isInteger(index) && index >= 0 && index < course.lessons.length)
            );
            const total = course.lessons.length;
            const percentage = total ? Math.round((completed.size / total) * 100) : 0;
            const complete = percentage === 100;
            const savedQuiz = quizProgress[courseKey] || {};
            const quizTotal = Object.values(quizSections[courseKey] || {}).reduce((count, questions) => count + questions.length, 0);
            const hasQuizScore = Number(savedQuiz.answeredCount) > 0 || savedQuiz.completed === true;
            const quizScoreLabel = hasQuizScore
                ? `Quiz score: ${Math.min(Number(savedQuiz.score) || 0, quizTotal)} / ${quizTotal}`
                : "Quiz score: Not taken yet";

            return `
                <div class="progress-item">
                    <div class="progress-label">
                        <span>${group.icons[courseIndex]} ${escapeHTML(course.title)}</span>
                        <span class="percentage">${percentage}%</span>
                        <i class="fa-solid fa-trophy ${complete ? "trophy-complete" : "trophy-incomplete"}" aria-label="${complete ? "Course completed" : "Course in progress"}"></i>
                    </div>
                    <div class="progress-bar" role="progressbar" aria-label="${escapeHTML(course.title)} progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percentage}">
                        <div class="progress-fill" style="width:${percentage}%"></div>
                    </div>
                    <small class="progress-count">${completed.size} of ${total} lessons completed</small>
                    <small class="progress-count quiz-score">${quizScoreLabel}</small>
                </div>
            `;
        }).join("");

        return `
            ${groupIndex ? '<div class="subject-divider"></div>' : ""}
            <div class="achievement-card">
                <div class="subject-title">${group.title}</div>
                ${cards}
            </div>
        `;
    }).join("");
}

export default async function ProfilePage() {

    const user =
        await getCurrentUser();

    const username =
        user?.user_metadata?.username ||
        "";

    const fullName =
        user?.user_metadata?.full_name ||
        user?.user_metadata?.name ||
        username ||
        user?.email?.split("@")[0] ||
        "Learner";

    const displayUsername =
        username ? `@${escapeHTML(username)}` : escapeHTML(user?.email || "Username not set");

    const learningProgress =
        await getLearningProgress();

    const quizProgress =
        user?.user_metadata?.quiz_progress || {};

    const avatar =
        user?.user_metadata?.avatar_url ||
        "";

    return `

        <div class="profile-page">

            <!-- PROFILE + SETTINGS -->

            <div class="profile-top">

                <!-- PROFILE -->

                <div class="profile-column">

                    <div class="section-title">
                        Profile
                    </div>

                    <section class="profile-card">

                        <h1 class="profile-name">
                            ${escapeHTML(fullName)}
                        </h1>

                        <p class="profile-username">
                            ${displayUsername}
                        </p>

                        <div
                            class="profile-avatar"
                            id="profile-avatar-preview"
                            role="button"
                            tabindex="0"
                            aria-label="Choose a profile picture"
                            title="Click or drop an image to choose a profile picture"
                        >
                            ${
                                avatar
                                ? `
                                    <img
                                        src="${escapeHTML(avatar)}"
                                        alt="Your profile picture"
                                        class="profile-avatar-img"
                                    >
                                `
                                : `
                                    <span class="profile-avatar-placeholder">
                                        Drag or Drop
                                        <br>
                                        your profile here
                                    </span>
                                `
                            }
                        </div>

                        <input
                            id="profile-avatar-input"
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            hidden
                        >

                        <button
                            class="profile-edit-btn"
                            id="profile-edit-btn"
                            type="button"
                        >
                            Change Photo →
                        </button>

                        <button
                            class="profile-avatar-save-btn"
                            id="profile-avatar-save"
                            type="button"
                            hidden
                        >
                            Save Profile Photo
                        </button>

                        <p
                            class="profile-avatar-status"
                            id="profile-avatar-status"
                            role="status"
                            aria-live="polite"
                        >
                            PNG, JPG or WEBP · Maximum 5 MB
                        </p>

                    </section>

                </div>

                <!-- SETTINGS -->

                <div class="settings-column">

                    <div class="section-title">
                        Settings
                    </div>

                    <section class="settings-card">

                        <div class="sub-heading">
                            Change Password
                        </div>

                        <label for="current-password">Current Password <span class="password-label-note">(email accounts)</span></label>
                        <input
                            id="current-password"
                            type="password"
                            class="settings-input"
                            autocomplete="current-password"
                        >

                        <label for="new-password">New Password</label>
                        <input
                            id="new-password"
                            type="password"
                            class="settings-input"
                            autocomplete="new-password"
                            minlength="8"
                        >

                        <label for="confirm-new-password">Re-enter New Password</label>
                        <input
                            id="confirm-new-password"
                            type="password"
                            class="settings-input"
                            autocomplete="new-password"
                            minlength="8"
                        >

                        <button class="text-action password-action" id="change-password-btn" type="button">
                            Change Password →
                        </button>
                        <p class="password-status" id="password-status" role="status" aria-live="polite"></p>

                        <div class="sub-heading">
                            Change Theme
                        </div>

                        <div class="theme-row">

                        <button
                            id="dark-mode-btn"
                            class="theme-option">
                            Dark Mode
                            <i class="fa-solid fa-moon"></i>
                        </button>

                        <button
                            id="light-mode-btn"
                            class="theme-option">
                            Light Mode
                            <i class="fa-solid fa-sun"></i>
                        </button>

                        </div>

                        <div class="danger-heading">
                            Danger Zone
                        </div>

                        <div class="danger-actions">

                            <button
                                id="delete-account-btn"
                                class="text-action">
                                Delete Account →
                            </button>

                            <button
                                id="logout-btn"
                                class="text-action">
                                Log Out →
                            </button>

                        </div>

                    </section>

                </div>

            </div>

            <!-- ACHIEVEMENT -->

            <div class="achievement-title-wrapper">

                <div class="section-title achievement-title">
                    Achievement
                </div>

            </div>

            <section class="achievement-section">

                <div class="progress-heading">
                    Progress
                </div>

                <div class="achievement-container">
                    ${renderAchievementCards(learningProgress, quizProgress)}
                </div>

            </section>

            <!-- DELETE ACCOUNT MODAL -->

            <div
                id="delete-modal"
                class="delete-modal hidden">

                <div
                    id="delete-modal-content"
                    class="delete-modal-content">

                </div>

            </div>

        </div>
    `;
}

import { navigate }
from "../js/router.js";

export async function initializeProfile() {

    // Change password through Supabase Auth.
    const passwordButton = document.getElementById("change-password-btn");
    const currentPasswordInput = document.getElementById("current-password");
    const newPasswordInput = document.getElementById("new-password");
    const confirmPasswordInput = document.getElementById("confirm-new-password");
    const passwordStatus = document.getElementById("password-status");

    const setPasswordStatus = (message, type = "") => {
        if (!passwordStatus) return;
        passwordStatus.textContent = message;
        passwordStatus.classList.remove("is-error", "is-success");
        if (type) passwordStatus.classList.add(`is-${type}`);
    };

    passwordButton?.addEventListener("click", async () => {
        const currentPassword = currentPasswordInput?.value || "";
        const newPassword = newPasswordInput?.value || "";
        const confirmPassword = confirmPasswordInput?.value || "";

        if (newPassword.length < 8) {
            setPasswordStatus("Your new password must be at least 8 characters long.", "error");
            newPasswordInput?.focus();
            return;
        }

        if (newPassword !== confirmPassword) {
            setPasswordStatus("The new passwords do not match.", "error");
            confirmPasswordInput?.focus();
            return;
        }

        passwordButton.disabled = true;
        passwordButton.textContent = "Updating...";
        setPasswordStatus("Verifying your account and updating your password...");

        try {
            await changePassword(currentPassword, newPassword);
            if (currentPasswordInput) currentPasswordInput.value = "";
            if (newPasswordInput) newPasswordInput.value = "";
            if (confirmPasswordInput) confirmPasswordInput.value = "";
            setPasswordStatus("Your password has been updated successfully.", "success");
        } catch (error) {
            console.error("Hiraya Hub: password update failed.", error);
            setPasswordStatus(error?.message || "Unable to update your password. Please try again.", "error");
        } finally {
            passwordButton.disabled = false;
            passwordButton.textContent = "Change Password →";
        }
    });

    // Profile photo selection, preview, and upload
    const avatarInput = document.getElementById("profile-avatar-input");
    const avatarPreview = document.getElementById("profile-avatar-preview");
    const avatarEditButton = document.getElementById("profile-edit-btn");
    const avatarSaveButton = document.getElementById("profile-avatar-save");
    const avatarStatus = document.getElementById("profile-avatar-status");
    let selectedAvatarFile = null;
    let temporaryAvatarUrl = null;

    const setAvatarStatus = (message, type = "") => {
        if (!avatarStatus) return;
        avatarStatus.textContent = message;
        avatarStatus.classList.remove("is-error", "is-success");
        if (type) avatarStatus.classList.add(`is-${type}`);
    };

    const openAvatarPicker = () => avatarInput?.click();

    const previewAvatarFile = file => {
        if (!file) return;
        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
        if (!allowedTypes.includes(file.type)) {
            setAvatarStatus("Please choose a JPG, PNG, or WEBP image.", "error");
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            setAvatarStatus("Image must be 5 MB or smaller.", "error");
            return;
        }
        selectedAvatarFile = file;
        if (temporaryAvatarUrl) URL.revokeObjectURL(temporaryAvatarUrl);
        temporaryAvatarUrl = URL.createObjectURL(file);
        const image = document.createElement("img");
        image.src = temporaryAvatarUrl;
        image.alt = "Profile picture preview";
        image.className = "profile-avatar-img";
        avatarPreview?.replaceChildren(image);
        if (avatarSaveButton) avatarSaveButton.hidden = false;
        setAvatarStatus(`${file.name} · Ready to upload`);
    };

    avatarEditButton?.addEventListener("click", openAvatarPicker);
    avatarPreview?.addEventListener("click", openAvatarPicker);
    avatarPreview?.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openAvatarPicker();
        }
    });
    avatarInput?.addEventListener("change", event => {
        previewAvatarFile(event.target.files?.[0]);
    });
    avatarPreview?.addEventListener("dragover", event => {
        event.preventDefault();
        avatarPreview.classList.add("is-dragging");
    });
    avatarPreview?.addEventListener("dragleave", () => {
        avatarPreview.classList.remove("is-dragging");
    });
    avatarPreview?.addEventListener("drop", event => {
        event.preventDefault();
        avatarPreview.classList.remove("is-dragging");
        previewAvatarFile(event.dataTransfer?.files?.[0]);
    });

    avatarSaveButton?.addEventListener("click", async () => {
        if (!selectedAvatarFile) return;
        avatarSaveButton.disabled = true;
        avatarSaveButton.textContent = "Uploading...";
        setAvatarStatus("Uploading your profile picture...");
        try {
            const result = await uploadProfileAvatar(selectedAvatarFile);
            const image = document.createElement("img");
            image.src = result.url;
            image.alt = "Your profile picture";
            image.className = "profile-avatar-img";
            avatarPreview?.replaceChildren(image);
            selectedAvatarFile = null;
            if (temporaryAvatarUrl) URL.revokeObjectURL(temporaryAvatarUrl);
            temporaryAvatarUrl = null;
            if (avatarInput) avatarInput.value = "";
            avatarSaveButton.hidden = true;
            setAvatarStatus("Your profile picture has been saved.", "success");
        } catch (error) {
            console.error("Hiraya Hub: profile photo upload failed.", error);
            setAvatarStatus(error?.message || "Unable to upload your photo. Please try again.", "error");
        } finally {
            avatarSaveButton.disabled = false;
            avatarSaveButton.textContent = "Save Profile Photo";
        }
    });

    const logoutBtn =
        document.getElementById(
            "logout-btn"
        );

    if (logoutBtn) {
        logoutBtn.type = "button";

        logoutBtn.addEventListener("click", async () => {
            if (logoutBtn.disabled) return;

            const originalLabel = logoutBtn.textContent;
            logoutBtn.disabled = true;
            logoutBtn.textContent = "Logging out...";

            let status = document.getElementById("logout-status");
            if (!status) {
                status = document.createElement("p");
                status.id = "logout-status";
                status.className = "password-status";
                status.setAttribute("role", "status");
                status.setAttribute("aria-live", "polite");
                logoutBtn.insertAdjacentElement("afterend", status);
            }
            status.textContent = "Signing you out securely...";
            status.classList.remove("is-error", "is-success");

            try {
                await logout();
                status.textContent = "You have been logged out. Redirecting...";
                status.classList.add("is-success");
            } catch (error) {
                console.error("Hiraya Hub: logout failed.", error);
                status.textContent = error?.message || "Unable to log out. Please check your connection and try again.";
                status.classList.add("is-error");
                logoutBtn.disabled = false;
                logoutBtn.textContent = originalLabel || "Log Out →";
            }
        });
    }

    const deleteBtn =
        document.getElementById(
            "delete-account-btn"
        );

    if (!deleteBtn) return;

    deleteBtn.addEventListener(
        "click",
        async () => {

            const user =
                await getCurrentUser();

            if (!user) return;

            const provider =
                user.app_metadata
                    ?.provider;

            const modal =
                document.getElementById(
                    "delete-modal"
                );

            const content =
                document.getElementById(
                    "delete-modal-content"
                );

            modal.classList.remove(
                "hidden"
            );

            if (
                provider ===
                "email"
            ) {

                content.innerHTML = `
                    <h2>
                        ⚠️ WARNING ⚠️
                    </h2>

                    <p>
                        Are you sure you want to delete your account?
                    </p>

                    <p>
                        It will delete:
                    </p>

                    <ul>
                        <li>Your Profile</li>
                        <li>Your Achievements</li>
                        <li>Your Progress</li>
                    </ul>

                    <p>
                        And this action cannot be undone!!
                    </p>

                    <label>
                        Password
                    </label>

                    <input
                        id="delete-password"
                        type="password"
                    >

                    <label>
                        Type:
                        DELETE MY ACCOUNT
                    </label>

                    <input
                        id="delete-confirm"
                    >

                    <label>
                        Or Type:
                        CANCEL DELETION
                    </label>

                    <input
                        id="delete-cancel"
                    >
                `;

            } else {

                content.innerHTML = `
                    <h2>
                        ⚠️ WARNING ⚠️
                    </h2>

                    <p>
                        Are you sure you want to delete your account?
                    </p>

                    <p>
                        It will delete:
                    </p>

                    <ul>
                        <li>Your Profile</li>
                        <li>Your Achievements</li>
                        <li>Your Progress</li>
                    </ul>

                    <p>
                        And this action cannot be undone!!
                    </p>

                    <label>
                        Enter your Email
                    </label>

                    <input
                        id="delete-email"
                    >

                    <label>
                        Type:
                        DELETE MY ACCOUNT
                    </label>

                    <input
                        id="delete-confirm"
                    >

                    <label>
                        Or Type:
                        CANCEL DELETION
                    </label>

                    <input
                        id="delete-cancel"
                    >
                `;
            }
        }
    );
}

function setupDeleteValidation(
    provider,
    user
){

    const inputs =
        document.querySelectorAll(
            "#delete-modal input"
        );

    inputs.forEach(input => {

        input.addEventListener(
            "keydown",
            async e => {

                if(
                    e.key !== "Enter"
                ) return;

                const confirm =
                    document
                    .getElementById(
                        "delete-confirm"
                    )
                    ?.value
                    .trim();

                const cancel =
                    document
                    .getElementById(
                        "delete-cancel"
                    )
                    ?.value
                    .trim();

                if(
                    cancel ===
                    "CANCEL DELETION"
                ){

                    document
                        .getElementById(
                            "delete-modal"
                        )
                        .classList.add(
                            "hidden"
                        );

                    return;
                }

                if(
                    confirm !==
                    "DELETE MY ACCOUNT"
                ){

                    alert(
                        "Confirmation phrase incorrect."
                    );

                    return;
                }

                if(
                    provider ===
                    "email"
                ){

                    alert(
                        "Ready for Supabase backend deletion."
                    );

                }else{

                    const email =
                        document
                        .getElementById(
                            "delete-email"
                        )
                        ?.value
                        .trim();

                    if(
                        email !==
                        user.email
                    ){

                        alert(
                            "Email does not match."
                        );

                        return;
                    }

                    alert(
                        "Ready for Supabase backend deletion."
                    );
                }

            }
        );

    });

}