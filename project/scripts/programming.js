// List of programming learning platforms
const resources = [
    {
        name: "freeCodeCamp",
        category: "Programming",
        cost: "Free",
        certificate: "Free Certifications",
        website: "https://www.freecodecamp.org/",
        description: "Interactive coding projects and certifications."
    },
    {
        name: "The Odin Project",
        category: "Programming",
        cost: "Free",
        certificate: "No Certificate",
        website: "https://www.theodinproject.com/",
        description: "Project-based full stack curriculum."
    },
    {
        name: "MDN Web Docs",
        category: "Programming",
        cost: "Free",
        certificate: "No Certificate",
        website: "https://developer.mozilla.org/",
        description: "Official documentation for web technologies."
    },
    {
        name: "Harvard CS50",
        category: "Programming",
        cost: "Free",
        certificate: "Available",
        website: "https://cs50.harvard.edu/x/",
        description: "Introduction to Computer Science."
    },
    {
        name: "W3Schools",
        category: "Programming",
        cost: "Free",
        certificate: "Paid",
        website: "https://www.w3schools.com/",
        description: "Beginner-friendly web development tutorials."
    }
];

// Select the card container and the search input
const container = document.querySelector("#resource-container");
const search = document.querySelector("#search");

// Display a list of resource cards on the page
function displayResources(resourceList) {
    if (!container) {
        return;
    }

    // Clear old cards before showing new ones
    container.innerHTML = "";

    // Show a message if no resources match
    if (resourceList.length === 0) {
        container.innerHTML = "<p>No programming resources match your search.</p>";
        return;
    }

    // Create and add one card for each resource
    resourceList.forEach(function (resource) {
        const card = document.createElement("article");
        card.classList.add("resource-card");

        card.innerHTML = `
            <h3>${resource.name}</h3>
            <p>${resource.description}</p>
            <p><strong>Category:</strong> ${resource.category}</p>
            <p><strong>Cost:</strong> ${resource.cost}</p>
            <p><strong>Certificate:</strong> ${resource.certificate}</p>
            <a
                href="${resource.website}"
                target="_blank"
                rel="noopener noreferrer"
                class="skill-link"
            >
                Visit Platform &rarr;
            </a>
        `;

        container.appendChild(card);
    });
}

// Show all programming resources when the page loads
displayResources(resources);

// Filter resources as the user types in the search box
if (search) {
    search.addEventListener("input", function () {
        const query = search.value.trim().toLowerCase();
        const filtered = [];

        resources.forEach(function (resource) {
            const text = (
                resource.name + " " +
                resource.category + " " +
                resource.certificate + " " +
                resource.description
            ).toLowerCase();

            if (text.includes(query)) {
                filtered.push(resource);
            }
        });

        displayResources(filtered);
    });
}
