// List of cybersecurity and networking platforms
const resources = [
    {
        name: "Cisco Networking Academy",
        category: "Networking",
        certificate: "Free Certificates",
        website: "https://www.netacad.com/",
        description: "Networking, cybersecurity, Linux and Python training."
    },
    {
        name: "Fortinet Training Institute",
        category: "Cybersecurity",
        certificate: "Available",
        website: "https://training.fortinet.com/",
        description: "Network security and cybersecurity fundamentals."
    },
    {
        name: "Palo Alto Networks Academy",
        category: "Cybersecurity",
        certificate: "Available",
        website: "https://www.paloaltonetworks.com/services/education/academy",
        description: "Security operations and cloud security training."
    },
    {
        name: "Cybrary",
        category: "Cybersecurity",
        certificate: "Subscription Based",
        website: "https://www.cybrary.it/",
        description: "Ethical hacking and security career training."
    },
    {
        name: "AWS Skill Builder",
        category: "Cloud Security",
        certificate: "Digital Badges",
        website: "https://skillbuilder.aws/",
        description: "AWS cloud and cloud security learning."
    },
    {
        name: "Google Cloud Skills Boost",
        category: "Cloud Security",
        certificate: "Skill Badges",
        website: "https://www.cloudskillsboost.google/",
        description: "Google Cloud labs and security training."
    }
];

// Select the card container and the search input
const container = document.querySelector("#resource-container");
const search = document.querySelector("#search");

// Display a list of cybersecurity cards on the page
function displayResources(resourceList) {
    if (!container) {
        return;
    }

    // Clear old cards before showing new ones
    container.innerHTML = "";

    // Show a message if no resources match
    if (resourceList.length === 0) {
        container.innerHTML = "<p>No cybersecurity resources match your search.</p>";
        return;
    }

    // Create and add one card for each platform
    resourceList.forEach(function (resource) {
        const card = document.createElement("article");
        card.classList.add("resource-card");

        card.innerHTML = `
            <h3>${resource.name}</h3>
            <p>${resource.description}</p>
            <p><strong>Category:</strong> ${resource.category}</p>
            <span class="cert-tag">${resource.certificate}</span>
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

// Show all cybersecurity platforms when the page loads
displayResources(resources);

// Filter platforms as the user types in the search box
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
