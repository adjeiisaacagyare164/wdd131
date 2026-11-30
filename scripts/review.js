
// Get the current review count from localStorage
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

// Increase the review count by one
reviewCount++;

// Save the updated count
localStorage.setItem("reviewCount", reviewCount);

// Display the review count
document.querySelector("#reviewCount").textContent =
    `You have submitted ${reviewCount} review(s).`;

// Display current year
document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

// Display last modified date
document.querySelector("#lastModified").textContent =
    `Last Modified: ${document.lastModified}`;
