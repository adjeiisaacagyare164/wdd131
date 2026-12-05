// Read the form values sent in the page URL (from contact.html)
const params = new URLSearchParams(window.location.search);

// Select the places on the page where confirmation details will appear
const summary = document.querySelector("#submission-summary");
const detailsList = document.querySelector("#submission-details");
const countDisplay = document.querySelector("#submission-count");

// Get the user's submitted name, category, and resource name
const senderName = (params.get("name") || "").trim();
const category = (params.get("category") || "").trim();
const resourceName = (params.get("resource") || "").trim();

// Update the confirmation message if a name was submitted
if (summary && senderName !== "") {
    let messageType = category;
    if (messageType === "") {
        messageType = "message";
    }
    summary.textContent = `Thank you, ${senderName}! Your ${messageType} has been received.`;
}

// Show the submitted category and resource name in the list
if (detailsList && senderName !== "") {
    detailsList.innerHTML = "";

    const categoryItem = document.createElement("li");
    if (category !== "") {
        categoryItem.textContent = `Category: ${category}`;
    } else {
        categoryItem.textContent = "Category: General Inquiry";
    }
    detailsList.appendChild(categoryItem);

    if (resourceName !== "") {
        const resourceItem = document.createElement("li");
        resourceItem.textContent = `Suggested Resource: ${resourceName}`;
        detailsList.appendChild(resourceItem);
    }

    const noteItem = document.createElement("li");
    noteItem.textContent = "We review every submission to keep Tech Skills Hub helpful for students.";
    detailsList.appendChild(noteItem);
}

// Count how many messages have been submitted in localStorage
if (countDisplay && senderName !== "") {
    let submissionCount = Number(localStorage.getItem("contactSubmissionCount")) || 0;
    submissionCount = submissionCount + 1;
    localStorage.setItem("contactSubmissionCount", submissionCount);
    countDisplay.textContent = `You have submitted ${submissionCount} messages.`;
}
