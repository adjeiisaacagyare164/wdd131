// Combined list of all learning resources across every category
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
    },
    {
        name: "Microsoft Learn",
        category: "Courses & Certifications",
        cost: "Free",
        certificate: "Learning Achievements",
        website: "https://learn.microsoft.com/",
        description: "Official Microsoft training for Azure, AI, cloud, and development."
    },
    {
        name: "IBM SkillsBuild",
        category: "Courses & Certifications",
        cost: "Free",
        certificate: "Digital Credentials",
        website: "https://skillsbuild.org/",
        description: "Technology and professional skills training."
    },
    {
        name: "Saylor Academy",
        category: "Courses & Certifications",
        cost: "Free",
        certificate: "Free Certificates",
        website: "https://www.saylor.org/",
        description: "Free online courses and assessments."
    },
    {
        name: "HP LIFE",
        category: "Courses & Certifications",
        cost: "Free",
        certificate: "Completion Certificates",
        website: "https://www.life-global.org/",
        description: "Entrepreneurship and digital skills courses."
    },
    {
        name: "Google Skillshop",
        category: "Courses & Certifications",
        cost: "Free",
        certificate: "Google Certifications",
        website: "https://skillshop.withgoogle.com/",
        description: "Google Ads and Analytics certifications."
    },
    {
        name: "HubSpot Academy",
        category: "Courses & Certifications",
        cost: "Free",
        certificate: "Free Certifications",
        website: "https://academy.hubspot.com/",
        description: "Marketing and SEO training."
    },
    {
        name: "Kaggle Learn",
        category: "Courses & Certifications",
        cost: "Free",
        certificate: "Completion Certificates",
        website: "https://www.kaggle.com/learn",
        description: "Machine learning and data science education."
    },
    {
        name: "Cisco Networking Academy",
        category: "Cybersecurity & Networking",
        cost: "Free",
        certificate: "Free Certificates",
        website: "https://www.netacad.com/",
        description: "Networking, cybersecurity, Linux and Python training."
    },
    {
        name: "Fortinet Training Institute",
        category: "Cybersecurity & Networking",
        cost: "Free",
        certificate: "Available",
        website: "https://training.fortinet.com/",
        description: "Network security and cybersecurity fundamentals."
    },
    {
        name: "Palo Alto Networks Academy",
        category: "Cybersecurity & Networking",
        cost: "Free",
        certificate: "Available",
        website: "https://www.paloaltonetworks.com/services/education/academy",
        description: "Security operations and cloud security training."
    },
    {
        name: "Cybrary",
        category: "Cybersecurity & Networking",
        cost: "Freemium",
        certificate: "Subscription Based",
        website: "https://www.cybrary.it/",
        description: "Ethical hacking and security career training."
    },
    {
        name: "AWS Skill Builder",
        category: "Cybersecurity & Networking",
        cost: "Free",
        certificate: "Digital Badges",
        website: "https://skillbuilder.aws/",
        description: "AWS cloud and cloud security learning."
    },
    {
        name: "Google Cloud Skills Boost",
        category: "Cybersecurity & Networking",
        cost: "Freemium",
        certificate: "Skill Badges",
        website: "https://www.cloudskillsboost.google/",
        description: "Google Cloud labs and security training."
    }
];

// Select the resource grid and filter buttons from the page
const container = document.querySelector("#resource-container");
const filterButtons = document.querySelectorAll(".filter-chip");
const search = document.querySelector("#search");

// Keep track of which category button is active
let activeCategory = "All";

// Display a list of resource cards inside the grid
function displayResources(resourceList) {
    if (!container) {
        return;
    }

    // Clear old cards before showing new ones
    container.innerHTML = "";

    // Show a message if nothing matches
    if (resourceList.length === 0) {
        container.innerHTML = "<p>No learning resources match your filter.</p>";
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

// Filter resources by the selected category and optional search text
function filterResources() {
    let query = "";
    if (search) {
        query = search.value.trim().toLowerCase();
    }

    const filtered = [];

    resources.forEach(function (resource) {
        const matchesCategory =
            activeCategory === "All" || resource.category === activeCategory;

        const text = (
            resource.name + " " +
            resource.category + " " +
            resource.cost + " " +
            resource.certificate + " " +
            resource.description
        ).toLowerCase();

        const matchesSearch = query === "" || text.includes(query);

        if (matchesCategory && matchesSearch) {
            filtered.push(resource);
        }
    });

    displayResources(filtered);
}

// Add a click event to each category filter button
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        // Match the button id to the resource category name
        if (button.id === "programming") {
            activeCategory = "Programming";
        } else if (button.id === "certifications") {
            activeCategory = "Courses & Certifications";
        } else if (button.id === "cybersecurity") {
            activeCategory = "Cybersecurity & Networking";
        } else {
            activeCategory = "All";
        }

        // Update the active styling on the buttons
        filterButtons.forEach(function (btn) {
            if (btn === button) {
                btn.classList.add("active");
                btn.setAttribute("aria-pressed", "true");
            } else {
                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");
            }
        });

        filterResources();
    });
});

// If a search box exists on the page, filter as the user types
if (search) {
    search.addEventListener("input", filterResources);
}

// Show all resources when the page first loads
displayResources(resources);
