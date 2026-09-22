const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for contacting me! I will get back to you soon.");

    contactForm.reset();

});
// Theme Toggle

const themeButton = document.getElementById("theme-toggle");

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