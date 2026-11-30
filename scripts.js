// Update this with your exact GitHub username and repository name
const GITHUB_REPO = "/kavitaramana/azad-works-file-recovery";

document.addEventListener("DOMContentLoaded", () => {
    initFaqAccordion();
    syncLatestRelease();
    setCopyrightYear();
    initScreenshotSlider();

});

// 1. Interactive FAQ Accordion
function initFaqAccordion() {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {
        const button = item.querySelector(".faq-question");
        const icon = item.querySelector(".faq-icon");

        button.addEventListener("click", () => {
            const isOpen = item.classList.contains("active");

            // Close all items first
            faqItems.forEach((other) => {
                other.classList.remove("active");
                other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
                other.querySelector(".faq-icon").textContent = "+";
            });

            // Toggle clicked item
            if (!isOpen) {
                item.classList.add("active");
                button.setAttribute("aria-expanded", "true");
                icon.textContent = "−";
            }
        });
    });
}

// 2. Automatically fetch latest .exe installer URL & version tag from GitHub Releases
async function syncLatestRelease() {
    const downloadBtn = document.getElementById("download-btn");
    const versionBadge = document.getElementById("version-badge");
    const repoLink = document.getElementById("repo-link");

    if (repoLink) {
        repoLink.href = `https://github.com${GITHUB_REPO}`;
    }

    try {
        const response = await fetch(`https://github.com${GITHUB_REPO}/releases/latest`);
        if (!response.ok) return;

        const release = await response.json();
        if (release.tag_name && versionBadge) {
            versionBadge.textContent = `${release.tag_name} • 100% Free • No File Size Limits`;
        }

        // Look for the Windows x64 .exe installer asset
        const exeAsset = release.assets?.find((asset) => asset.name.endsWith("-setup.exe") || asset.name.endsWith(".exe"));
        if (exeAsset && downloadBtn) {
            downloadBtn.href = exeAsset.browser_download_url;
            const sizeMb = (exeAsset.size / (1024 * 1024)).toFixed(1);
            downloadBtn.textContent = `⬇ Download for Windows (${sizeMb} MB)`;
        }
    } catch (err) {
        // Gracefully fall back to the default /releases/latest link
        console.warn("Using default GitHub release URL:", err);
    }
}

// 3. Keep footer year up to date
function setCopyrightYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}


// 4. Auto-Sliding Screenshot Carousel (pauses on hover)
function initScreenshotSlider() {
    const track = document.getElementById("carousel-track");
    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".carousel-dots .dot");
    const prevBtn = document.getElementById("prev-slide");
    const nextBtn = document.getElementById("next-slide");
    const container = document.querySelector(".screenshot-box");

    if (!track || slides.length === 0) return;

    let currentIndex = 0;
    let slideInterval;

    function goToSlide(index) {
        currentIndex = (index + slides.length) % slides.length;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });
    }

    function startAutoSlide() {
        slideInterval = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, 3500); // Advances every 3.5 seconds
    }

    function resetAutoSlide() {
        clearInterval(slideInterval);
        startAutoSlide();
    }

    prevBtn?.addEventListener("click", () => {
        goToSlide(currentIndex - 1);
        resetAutoSlide();
    });

    nextBtn?.addEventListener("click", () => {
        goToSlide(currentIndex + 1);
        resetAutoSlide();
    });

    dots.forEach((dot) => {
        dot.addEventListener("click", () => {
            const idx = parseInt(dot.getAttribute("data-index"), 10);
            goToSlide(idx);
            resetAutoSlide();
        });
    });

    // Pause auto-slide when user hovers over the screenshot to inspect it
    container?.addEventListener("mouseenter", () => clearInterval(slideInterval));
    container?.addEventListener("mouseleave", startAutoSlide);

    startAutoSlide();
}

