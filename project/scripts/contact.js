// Select the contact form and the feedback message area
const form = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");

// Check the required fields before the form goes to review.html
if (form && feedback) {
    form.addEventListener("submit", function (event) {
        const nameInput = document.querySelector("#name");
        const emailInput = document.querySelector("#email");

        // Remove extra spaces from the name and email values
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();

        // Stop the form if name or email is empty
        if (name === "" || email === "") {
            event.preventDefault();
            feedback.textContent = "Please enter your name and email.";
            return;
        }

        // Save the trimmed values and clear any old error message
        nameInput.value = name;
        emailInput.value = email;
        feedback.textContent = "";
    });
}
