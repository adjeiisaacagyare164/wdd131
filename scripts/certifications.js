const resources = [

    {
        name: "Microsoft Learn",
        category: "Certification",
        cost: "Free",
        certificate: "Learning Achievements",
        website: "https://learn.microsoft.com/",
        description: "Official Microsoft learning platform covering Azure, AI, Microsoft 365, cloud computing, security, and software development."
    },

    {
        name: "IBM SkillsBuild",
        category: "Certification",
        cost: "Free",
        certificate: "Digital Credentials",
        website: "https://skillsbuild.org/",
        description: "Technology and career-development courses with digital badges and professional skills training."
    },

    {
        name: "Saylor Academy",
        category: "Certification",
        cost: "Free",
        certificate: "Free Certificates",
        website: "https://www.saylor.org/",
        description: "College-level online courses in computer science, business, mathematics, and many other subjects."
    },

    {
        name: "OpenLearn",
        category: "Certification",
        cost: "Free",
        certificate: "Statements of Participation",
        website: "https://www.open.edu/openlearn/",
        description: "Free university-level learning from The Open University."
    },

    {
        name: "HP LIFE",
        category: "Certification",
        cost: "Free",
        certificate: "Completion Certificates",
        website: "https://www.life-global.org/",
        description: "Business, entrepreneurship, communication, and digital skills courses."
    },

    {
        name: "Google Skillshop",
        category: "Certification",
        cost: "Free",
        certificate: "Certifications Available",
        website: "https://skillshop.withgoogle.com/",
        description: "Training for Google Ads, Analytics, YouTube, and digital marketing."
    },

    {
        name: "HubSpot Academy",
        category: "Certification",
        cost: "Free",
        certificate: "Free Certifications",
        website: "https://academy.hubspot.com/",
        description: "Professional certifications in marketing, SEO, email marketing, CRM, and sales."
    },

    {
        name: "Kaggle Learn",
        category: "Data Science",
        cost: "Free",
        certificate: "Completion Certificates",
        website: "https://www.kaggle.com/learn",
        description: "Short, practical courses covering Python, machine learning, AI, SQL, and data visualization."
    },

    {
        name: "Coursera",
        category: "Professional Development",
        cost: "Free and Paid",
        certificate: "Usually Paid",
        website: "https://www.coursera.org/",
        description: "University and industry courses covering technology, business, AI, and data science."
    },

    {
        name: "edX",
        category: "Professional Development",
        cost: "Free and Paid",
        certificate: "Verified Certificates",
        website: "https://www.edx.org/",
        description: "Courses from universities and institutions in computer science, engineering, business, AI, and more."
    }

];

const container = document.querySelector("#resource-container");

function displayResources(resourceList) {

    container.innerHTML = "";

    resourceList.forEach(resource => {

        const card = document.createElement("article");

        card.classList.add("resource-card");

        card.innerHTML = `

            <h3>${resource.name}</h3>

            <p>${resource.description}</p>

            <p>
                <strong>Category:</strong>
                ${resource.category}
            </p>

            <p>
                <strong>Cost:</strong>
                ${resource.cost}
            </p>

            <span class="badge">
                ${resource.certificate}
            </span>

            <br><br>

            <a
                href="${resource.website}"
                target="_blank"
                rel="noopener noreferrer"
                class="resource-link">

                Visit Platform

            </a>

        `;

        container.appendChild(card);

    });

}

displayResources(resources);

const search = document.querySelector("#search");

if (search) {

    search.addEventListener("input", () => {

        const query =
            search.value.toLowerCase();

        const filteredResources =
            resources.filter(resource =>

                resource.name
                    .toLowerCase()
                    .includes(query)

                ||

                resource.category
                    .toLowerCase()
                    .includes(query)

                ||

                resource.description
                    .toLowerCase()
                    .includes(query)

            );

        displayResources(filteredResources);

    });

}