const resources = [
    {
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

function displayResources(resourceList) {
    if (!container) {
        return;
    }

    container.innerHTML = "";

    if (resourceList.length === 0) {
        container.innerHTML = `<p>No certification platforms match your search.</p>`;
        return;
    }

    resourceList.forEach(resource => {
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

displayResources(resources);

if (search) {
    search.addEventListener("input", () => {
        const query = search.value.trim().toLowerCase();

        const filtered = resources.filter(resource =>
            resource.name.toLowerCase().includes(query) ||
            resource.category.toLowerCase().includes(query) ||
            resource.certificate.toLowerCase().includes(query) ||
            resource.description.toLowerCase().includes(query)
        );

        displayResources(filtered);
    });
}