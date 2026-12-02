const resources = [

    {
        name: "freeCodeCamp",
        category: "Programming",
        cost: "Free",
        certificate: "Free Certifications",
        website: "https://www.freecodecamp.org/",
        description: "Interactive programming curriculum with projects in web development, databases, APIs, and Python."
    },

    {
        name: "The Odin Project",
        category: "Programming",
        cost: "Free",
        certificate: "No Certificate",
        website: "https://www.theodinproject.com/",
        description: "Project-based curriculum covering full-stack web development."
    },

    {
        name: "MDN Web Docs",
        category: "Programming",
        cost: "Free",
        certificate: "No Certificate",
        website: "https://developer.mozilla.org/",
        description: "Official documentation and learning resources for HTML, CSS, JavaScript, and web APIs."
    },

    {
        name: "Harvard CS50",
        category: "Programming",
        cost: "Free",
        certificate: "Available",
        website: "https://cs50.harvard.edu/x/",
        description: "Introduction to computer science and programming fundamentals."
    },

    {
        name: "Codecademy",
        category: "Programming",
        cost: "Freemium",
        certificate: "Pro Required",
        website: "https://www.codecademy.com/",
        description: "Interactive coding lessons in Python, JavaScript, SQL, and more."
    },

    {
        name: "W3Schools",
        category: "Programming",
        cost: "Free",
        certificate: "Paid",
        website: "https://www.w3schools.com/",
        description: "Beginner-friendly tutorials, examples, and references for web technologies."
    },

    {
        name: "SoloLearn",
        category: "Programming",
        cost: "Freemium",
        certificate: "Available",
        website: "https://www.sololearn.com/",
        description: "Mobile-friendly interactive coding lessons."
    },

    {
        name: "CodePen",
        category: "Programming",
        cost: "Free",
        certificate: "No Certificate",
        website: "https://codepen.io/",
        description: "Online playground for experimenting with HTML, CSS, and JavaScript."
    },

    {
        name: "GeeksforGeeks",
        category: "Programming",
        cost: "Free/Paid",
        certificate: "Course Dependent",
        website: "https://www.geeksforgeeks.org/",
        description: "Programming tutorials, interview preparation, and technical articles."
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

            <p><strong>Cost:</strong> ${resource.cost}</p>

            <p><strong>Certificate:</strong> ${resource.certificate}</p>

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

const searchInput = document.querySelector("#search");

if (searchInput) {

    searchInput.addEventListener("input", () => {

        const searchValue =
            searchInput.value.toLowerCase();

        const filteredResources =
            resources.filter(resource =>

                resource.name
                    .toLowerCase()
                    .includes(searchValue)

                ||

                resource.description
                    .toLowerCase()
                    .includes(searchValue)
            );

        displayResources(filteredResources);

    });

}