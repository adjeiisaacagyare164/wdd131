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
    }, {
        name: "Microsoft Learn",
        category: "Certification",
        certificate: "Learning Achievements",
        website: "https://learn.microsoft.com/",
        description: "Official Microsoft training for Azure, AI, cloud, and development."
    },
    {
        name: "IBM SkillsBuild",
        category: "Certification",
        certificate: "Digital Credentials",
        website: "https://skillsbuild.org/",
        description: "Technology and professional skills training."
    },
    {
        name: "Saylor Academy",
        category: "Certification",
        certificate: "Free Certificates",
        website: "https://www.saylor.org/",
        description: "Free online courses and assessments."
    },
    {
        name: "HP LIFE",
        category: "Certification",
        certificate: "Completion Certificates",
        website: "https://www.life-global.org/",
        description: "Entrepreneurship and digital skills courses."
    },
    {
        name: "Google Skillshop",
        category: "Certification",
        certificate: "Google Certifications",
        website: "https://skillshop.withgoogle.com/",
        description: "Google Ads and Analytics certifications."
    },
    {
        name: "HubSpot Academy",
        category: "Certification",
        certificate: "Free Certifications",
        website: "https://academy.hubspot.com/",
        description: "Marketing and SEO training."
    },
    {
        name: "Kaggle Learn",
        category: "Data Science",
        certificate: "Completion Certificates",
        website: "https://www.kaggle.com/learn",
        description: "Machine learning and data science education."
    }
];

const container = document.querySelector("#resource-container");
const search = document.querySelector("#search");
const filterButtons = document.querySelectorAll(".filter-chip");

const categoryMap = {
    all: "All",
    programming: "Programming",
    certifications: "Courses & Certifications",
    cybersecurity: "Cybersecurity & Networking"
};

let activeFilter = "all";

function displayResources(resourceList) {
    if (!container) {
        return;
    }

    container.innerHTML = "";

    if (resourceList.length === 0) {
        container.innerHTML = "<p>No learning resources match your current filter or search.</p>";
        return;
    }

    resourceList.forEach(resource => {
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

function applyFilters() {
    const query = search ? search.value.trim().toLowerCase() : "";
    const selectedCategory = categoryMap[activeFilter] || "All";

    const filtered = resources.filter(resource => {
        const matchesCategory =
            selectedCategory === "All" || resource.category === selectedCategory;
        const matchesSearch =
            query === "" ||
            resource.name.toLowerCase().includes(query) ||
            resource.category.toLowerCase().includes(query) ||
            resource.cost.toLowerCase().includes(query) ||
            resource.certificate.toLowerCase().includes(query) ||
            resource.description.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });

    displayResources(filtered);
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        activeFilter = button.id;

        filterButtons.forEach(btn => {
            const isActive = btn === button;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        applyFilters();
    });
});

if (search) {
    search.addEventListener("input", applyFilters);
}

applyFilters();


filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        activeFilter = button.id;

        filterButtons.forEach(btn => {
            const isActive = btn === button;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        applyFilters();
    });
});

if (search) {
    search.addEventListener("input", applyFilters);
}

applyFilters();