const form = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");

if (form && feedback) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const category = document.querySelector("#category").value;

        if (name === "" || email === "") {
            feedback.textContent = "Please enter your name and email.";
            return;
        }

        feedback.textContent = `Thank you, ${name}! Your ${category} was sent.`;
        form.reset();
    });
}