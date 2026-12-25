export function mountSplash(root, options = {}) {
    const {
        theme = "dark",
        onThemeToggle = () => {},
        onStart = () => {}
    } = options;

    root.innerHTML = `
        <section class="splash-screen">

            <div class="splash-background">
                <div class="glow glow-one"></div>
                <div class="glow glow-two"></div>
                <div class="grid-pattern"></div>
            </div>

            <header class="splash-header">

                <a class="brand" href="#" aria-label="MathLearn">
                    <span class="brand-symbol">π</span>
                    <span class="brand-name">MathLearn</span>
                </a>

                <button
                    class="theme-toggle"
                    id="theme-toggle"
                    aria-label="Ganti tema"
                    title="Ganti tema"
                >
                    <span id="theme-icon">
                        ${theme === "dark" ? "☀" : "☾"}
                    </span>
                </button>

            </header>

            <div class="splash-content">

                <div class="splash-logo-wrapper">

                    <div class="logo-ring ring-one"></div>
                    <div class="logo-ring ring-two"></div>

                    <div class="splash-logo">
                        π
                    </div>

                </div>

                <div class="splash-text">

                    <span class="splash-label">
                        YOUR MATHEMATICS JOURNEY
                    </span>

                    <h1>
                        Explore the World
                        <span>of Mathematics.</span>
                    </h1>

                    <p>
                        Pelajari matematika dari konsep paling dasar
                        hingga tingkat lanjut. Satu langkah,
                        satu pemahaman, tanpa batas.
                    </p>

                </div>

                <div class="loading-section" id="loading-section">

                    <div class="loading-info">
                        <span>Menyiapkan pengalaman belajar</span>
                        <span id="loading-percent">0%</span>
                    </div>

                    <div
                        class="loading-track"
                        role="progressbar"
                        aria-label="Memuat aplikasi"
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-valuenow="0"
                        id="loading-bar"
                    >
                        <div class="loading-progress" id="loading-progress"></div>
                    </div>

                    <p id="loading-status">
                        Menginisialisasi aplikasi...
                    </p>

                </div>

                <button
                    class="start-button"
                    id="start-button"
                    hidden
                >
                    <span>Mulai Belajar</span>
                    <span class="button-arrow">→</span>
                </button>

            </div>

            <footer class="splash-footer">
                <span>MATHEMATICS • KNOWLEDGE • DISCOVERY</span>
                <span>© 2026 MathLearn</span>
            </footer>

        </section>
    `;

    // Theme button
    const themeButton = root.querySelector("#theme-toggle");

    themeButton.addEventListener("click", onThemeToggle);

    // Loading elements
    const progress = root.querySelector("#loading-progress");
    const percent = root.querySelector("#loading-percent");
    const status = root.querySelector("#loading-status");
    const loadingSection = root.querySelector("#loading-section");
    const startButton = root.querySelector("#start-button");
    const loadingBar = root.querySelector("#loading-bar");

    const messages = [
        "Menginisialisasi aplikasi...",
        "Menyiapkan sistem pembelajaran...",
        "Menyiapkan tampilan...",
        "Hampir selesai..."
    ];

    let value = 0;
    let messageIndex = 0;

    const timer = setInterval(() => {
        value = Math.min(value + Math.floor(Math.random() * 9) + 4, 100);

        progress.style.width = `${value}%`;
        percent.textContent = `${value}%`;

        loadingBar.setAttribute("aria-valuenow", value);

        if (value >= 25 && messageIndex < 1) {
            messageIndex = 1;
            status.textContent = messages[1];
        }

        if (value >= 55 && messageIndex < 2) {
            messageIndex = 2;
            status.textContent = messages[2];
        }

        if (value >= 80 && messageIndex < 3) {
            messageIndex = 3;
            status.textContent = messages[3];
        }

        if (value >= 100) {
            clearInterval(timer);

            loadingSection.classList.add("loading-complete");

            startButton.hidden = false;
            startButton.classList.add("button-visible");
        }

    }, 100);

    // Start button
    startButton.addEventListener("click", () => {
        clearInterval(timer);

        root.querySelector(".splash-content")
            .classList.add("splash-exit");

        setTimeout(() => {
            onStart();
        }, 350);
    });
}
