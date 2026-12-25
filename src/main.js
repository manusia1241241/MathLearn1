import "./style.css";
import { mountSplash } from "./interfaces/splash.js";

const app = document.getElementById("app");

// Theme management
const savedTheme = localStorage.getItem("mathlearn-theme");

let currentTheme = savedTheme === "light" ? "light" : "dark";

function applyTheme() {
    document.documentElement.dataset.theme = currentTheme;

    localStorage.setItem("mathlearn-theme", currentTheme);
}

function toggleTheme() {
    currentTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme();

    // Refresh current interface
    renderCurrentPage();
}

// Page management
let currentPage = "splash";

function renderCurrentPage() {
    if (currentPage === "splash") {
        mountSplash(app, {
            theme: currentTheme,
            onThemeToggle: toggleTheme,
            onStart: openNextPage
        });
    }
}

function openNextPage() {
    currentPage = "next";

    app.innerHTML = `
        <section class="next-placeholder">
            <div class="placeholder-content">
                <div class="placeholder-logo">π</div>

                <h1>Selamat Datang!</h1>

                <p>
                    Interface Dashboard MathLearn
                    akan dibuat pada tahap berikutnya.
                </p>

                <button id="back-to-splash">
                    Kembali
                </button>
            </div>
        </section>
    `;

    document
        .getElementById("back-to-splash")
        .addEventListener("click", () => {
            currentPage = "splash";
            renderCurrentPage();
        });
}

// Initialize application
applyTheme();
renderCurrentPage();
