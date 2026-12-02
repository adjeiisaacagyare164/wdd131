const resources = [

    {
        name: "Cisco Networking Academy",
        category: "Networking",
        cost: "Free",
        certificate: "Free Certificates Available",
        website: "https://www.netacad.com/",
        description: "Industry-recognized courses covering networking, cybersecurity, Linux, Python, and IT fundamentals."
    },

    {
        name: "Fortinet Training Institute",
        category: "Cybersecurity",
        cost: "Free and Paid",
        certificate: "Available",
        website: "https://training.fortinet.com/",
        description: "Professional cybersecurity training focused on network security, firewalls, cloud security, and threat prevention."
    },

    {
        name: "Palo Alto Networks Cybersecurity Academy",
        category: "Cybersecurity",
        cost: "Free",
        certificate: "Program Dependent",
        website: "https://www.paloaltonetworks.com/services/education/academy",
        description: "Educational cybersecurity resources covering cloud security, network security, and security operations."
    },

    {
        name: "Cybrary",
        category: "Cybersecurity",
        cost: "Freemium",
        certificate: "Available",
        website: "https://www.cybrary.it/",
        description: "Career-focused cybersecurity learning paths including penetration testing, forensics, and security operations."
    },

    {
        name: "EC-Council CodeRed",
        category: "Ethical Hacking",
        cost: "Free and Paid",
        certificate: "Course Dependent",
        website: "https://codered.eccouncil.org/",
        description: "Cybersecurity training platform covering ethical hacking, penetration testing, and cyber defense."
    },

    {
        name: "AWS Skill Builder",
        category: "Cloud Security",
        cost: "Free and Paid",
        certificate: "Digital Badges",
        website: "https://skillbuilder.aws/",
        description: "Amazon Web Services training platform covering cloud security, networking, and cloud architecture."
    },

    {
        name: "Google Cloud Skills Boost",
        category: "Cloud Security",
        cost: "Free and Paid",
        certificate: "Skill Badges",
        website: "https://www.cloudskillsboost.google/",
        description: "Hands-on cloud labs and training covering security, networking, AI, and cloud infrastructure."
    },

    {
        name: "Alibaba Cloud Academy",
        category: "Cloud Computing",
        cost: "Free and Paid",
        certificate: "Available",
        website: "https://www.alibabacloud.com/academy",
        description: "Cloud technology training covering infrastructure, networking, databases, and security."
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