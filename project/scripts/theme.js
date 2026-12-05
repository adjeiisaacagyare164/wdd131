// Select the theme button, mobile menu button, and navigation list
const themeButton = document.querySelector("#theme-toggle");
const menuButton = document.querySelector("#menu");
const navMenu = document.querySelector("#nav-menu");

// Read the saved theme from localStorage
const savedTheme = localStorage.getItem("theme");

// Apply either dark mode or light mode to the page
function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark-mode");
        if (themeButton) {
            themeButton.textContent = "☀️";
            themeButton.setAttribute("aria-label", "Switch to light mode");
        }
    } else {
        document.body.classList.remove("dark-mode");
        if (themeButton) {
            themeButton.textContent = "🌙";
            themeButton.setAttribute("aria-label", "Switch to dark mode");
        }
    }
}

// Set the initial theme when the page loads
if (savedTheme === "dark") {
    applyTheme("dark");
} else {
    applyTheme("light");
}

// Switch theme when the user clicks the theme button
if (themeButton) {
    themeButton.addEventListener("click", function () {
        let nextTheme = "dark";
        if (document.body.classList.contains("dark-mode")) {
            nextTheme = "light";
        }

        // Save the chosen theme so it stays after reloading
        localStorage.setItem("theme", nextTheme);
        applyTheme(nextTheme);
    });
}

// Open or close the mobile menu when the menu button is clicked
if (menuButton && navMenu) {
    menuButton.addEventListener("click", function () {
        const isOpen = navMenu.classList.toggle("open");
        menuButton.classList.toggle("open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the mobile menu after clicking any navigation link
    const navLinks = navMenu.querySelectorAll("a");
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("open");
            menuButton.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
}
