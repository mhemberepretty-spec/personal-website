// Contact Form

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Thank you for contacting me! I will get back to you soon.");

        contactForm.reset();

    });

}

// Theme Toggle

const themeButton = document.getElementById("theme-toggle");

if (themeButton) {

    themeButton.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            themeButton.textContent = "☀️";

            localStorage.setItem("theme", "dark");

        } else {

            themeButton.textContent = "🌙";

            localStorage.setItem("theme", "light");

        }

    });

    // Remember Theme

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark-mode");

        themeButton.textContent = "☀️";
    }
}

// Motion

(function () {

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) return;

    // Scroll progress bar

    const progress = document.createElement("div");
    progress.className = "scroll-progress";
    document.body.prepend(progress);

    function updateProgress() {

        const scrollable = document.documentElement.scrollHeight - window.innerHeight;

        const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

        progress.style.width = percent + "%";
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();

    // Reveal elements as they scroll into view

    if (!("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll(
        ".nav-links li, .welcome, .home-text h1, .home-text h2, .home-text > p, " +
        ".home-buttons, .home-image, .section-title, .skill-card, .project-card, " +
        ".contact-info, .contact-form, .project-details-content, footer"
    );

    if (!targets.length) return;

    const counters = new WeakMap();

    targets.forEach((element) => {

        const parent = element.parentElement;
        const index = counters.get(parent) || 0;

        counters.set(parent, index + 1);
        element.style.setProperty("--reveal-delay", (index * 0.09) + "s");
        element.classList.add("reveal");

        // Remove animation styles once finished so hover transforms keep working

        element.addEventListener("animationend", (event) => {

            if (event.animationName === "revealUp") {
                element.classList.remove("reveal", "is-visible");
            }
        });
    });

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    targets.forEach((element) => observer.observe(element));

})();
