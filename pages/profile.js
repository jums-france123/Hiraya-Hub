import {
    getCurrentUser
}
from "../services/auth.js";

export default async function ProfilePage() {

    const user =
        await getCurrentUser();

    const fullName =
        user?.user_metadata?.full_name ||
        user?.user_metadata?.name ||
        "Juan Dela Cruz";

    const username =
        user?.email ||
        "dela-cruz-123";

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
                            ${fullName}
                        </h1>

                        <p class="profile-username">
                            ${username}
                        </p>

                        <div class="profile-avatar">

                            ${
                                avatar
                                ? `
                                    <img
                                        src="${avatar}"
                                        alt="Profile"
                                        class="profile-avatar-img"
                                    >
                                `
                                : `
                                    Drag or Drop
                                    <br>
                                    your profile here
                                `
                            }

                        </div>

                        <button class="profile-edit-btn">
                            edit →
                        </button>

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

                        <label>Current Password</label>
                        <input
                            type="password"
                            class="settings-input"
                        >

                        <label>New Password</label>
                        <input
                            type="password"
                            class="settings-input"
                        >

                        <label>Re-enter New Password</label>
                        <input
                            type="password"
                            class="settings-input"
                        >

                        <button class="text-action password-action">
                            Change Password →
                        </button>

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

                            <button class="text-action">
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

                    <!-- SCIENCE -->

                    <div class="achievement-card">

                        <div class="subject-title">
                            SCIENCE
                        </div>

                        <div class="progress-item">

                            <div class="progress-label">
                                <span>🧬 Biology</span>
                                <span class="percentage">72%</span>
                                <i class="fa-solid fa-trophy trophy-incomplete"></i>
                            </div>

                            <div class="progress-bar">
                                <div class="progress-fill" style="width:72%"></div>
                            </div>

                        </div>

                        <div class="progress-item">

                            <div class="progress-label">
                                <span>🧠 Earth Science</span>
                                <span class="percentage">100%</span>
                                <i class="fa-solid fa-trophy trophy-complete"></i>
                            </div>

                            <div class="progress-bar">
                                <div class="progress-fill" style="width:100%"></div>
                            </div>

                        </div>

                        <div class="progress-item">

                            <div class="progress-label">
                                <span>🚀 Astronomy</span>
                                <span class="percentage">60%</span>
                                <i class="fa-solid fa-trophy trophy-incomplete"></i>
                            </div>

                            <div class="progress-bar">
                                <div class="progress-fill" style="width:60%"></div>
                            </div>

                        </div>

                    </div>

                    <div class="subject-divider"></div>

                    <!-- MATH -->

                    <div class="achievement-card">

                        <div class="subject-title">
                            MATH
                        </div>

                        <div class="progress-item">

                            <div class="progress-label">
                                <span>[x] Algebra</span>
                                <span class="percentage">72%</span>
                                <i class="fa-solid fa-trophy trophy-incomplete"></i>
                            </div>

                            <div class="progress-bar">
                                <div class="progress-fill" style="width:72%"></div>
                            </div>

                        </div>

                        <div class="progress-item">

                            <div class="progress-label">
                                <span>△ Geometry</span>
                                <span class="percentage">100%</span>
                                <i class="fa-solid fa-trophy trophy-complete"></i>
                            </div>

                            <div class="progress-bar">
                                <div class="progress-fill" style="width:100%"></div>
                            </div>

                        </div>

                        <div class="progress-item">

                            <div class="progress-label">
                                <span>◔ Statistics</span>
                                <span class="percentage">60%</span>
                                <i class="fa-solid fa-trophy trophy-incomplete"></i>
                            </div>

                            <div class="progress-bar">
                                <div class="progress-fill" style="width:60%"></div>
                            </div>

                        </div>

                    </div>

                    <div class="subject-divider"></div>

                    <!-- WEB DEV -->

                    <div class="achievement-card">

                        <div class="subject-title">
                            WEB DEV
                        </div>

                        <div class="progress-item">

                            <div class="progress-label">
                                <span>HTML</span>
                                <span class="percentage">72%</span>
                                <i class="fa-solid fa-trophy trophy-incomplete"></i>
                            </div>

                            <div class="progress-bar">
                                <div class="progress-fill" style="width:72%"></div>
                            </div>

                        </div>

                        <div class="progress-item">

                            <div class="progress-label">
                                <span>CSS</span>
                                <span class="percentage">100%</span>
                                <i class="fa-solid fa-trophy trophy-complete"></i>
                            </div>

                            <div class="progress-bar">
                                <div class="progress-fill" style="width:100%"></div>
                            </div>

                        </div>

                        <div class="progress-item">

                            <div class="progress-label">
                                <span>JavaScript</span>
                                <span class="percentage">60%</span>
                                <i class="fa-solid fa-trophy trophy-incomplete"></i>
                            </div>

                            <div class="progress-bar">
                                <div class="progress-fill" style="width:60%"></div>
                            </div>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    `;
}

import { logout }
from "../services/auth.js";

import { navigate }
from "../js/router.js";

export function initializeProfile() {

    const logoutBtn =
        document.getElementById(
            "logout-btn"
        );

    if (!logoutBtn) return;

    logoutBtn.addEventListener(
        "click",
        async () => {

            try {

                await logout();

                await updateSidebarAuth();

                navigate("/");

            } catch (error) {

                console.error(
                    "Logout failed:",
                    error
                );
            }
        }
    );
}