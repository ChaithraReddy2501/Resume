// ===============================
// Resume Data
// ===============================

const profile = {
    name: "Chaithra Mudireddy",
    role: "B.Tech 1st Year Student | Aspiring Full Stack Developer",
    college: "Aurora Deemed to be University",
    objective:
        "Motivated and enthusiastic B.Tech 1st year student with strong interest in Full Stack Development, Python, JavaScript, and Web Technologies. Passionate about building responsive and user-friendly applications while continuously learning modern technologies and developing innovative technical solutions."
};

// Education Data
const education = [
    {
        degree: "B.Tech",
        college: "Aurora Deemed to be University",
        year: "2025 – Present",
        details: "Currently Pursuing 1st Year"
    },

    {
        degree: "Intermediate (MPC)",
        college: "Narayana Junior College",
        year: "2023 – 2025",
        details: "Percentage: 90.6%"
    }
];

// Skills Data
const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Python",
    "MySQL",
    "React.js",
    "Database Management"
];

// Projects Data
const projects = [
    {
        title: "Scientific Calculator",
        description:
            "Initially developed a static scientific calculator and later upgraded it into a real-time interactive calculator using JavaScript."
    },

    {
        title: "Number Guessing Game",
        description:
            "Created a Python-based number guessing game using loops, conditions, and random number generation concepts."
    },

    {
        title: "Smart Attendance System",
        description:
            "Developed a smart attendance management system using Python for efficient attendance tracking and management."
    },

    {
        title: "Restaurant Management System",
        description:
            "Built an IDMS-based restaurant management system to manage orders, billing, and customer records."
    },

    {
        title: "Pharmacy Management System",
        description:
            "Developed a pharmacy management application with responsive UI and management features."
    },

    {
        title: "Amazon-Type Application",
        description:
            "Created an e-commerce style Amazon-inspired frontend application with product display and responsive layouts."
    },

    {
        title: "Portfolio Website",
        description:
            "Designed and developed a modern personal portfolio website using HTML, CSS, and JavaScript."
    },

    {
        title: "Smart Sensors for Environmental Monitoring",
        description:
            "Developed a chemistry-related project using smart sensors for monitoring environmental conditions and improving environmental awareness."
    }
];

// Experience Data
const experience = [
    {
        title: "Fresher",
        description:
            "Actively learning Full Stack Development and building academic and personal projects."
    }
];

// Contact Data
const contact = {
    phone: "+91 9876543210",
    email: "chaithra@example.com",
    address: "Boduppal, Hyderabad, Telangana"
};

// ===============================
// Profile Section
// ===============================

document.getElementById("profileName").textContent = profile.name;

document.getElementById("profileRole").textContent = profile.role;

document.getElementById("profileCollege").textContent =
    profile.college;

document.getElementById("aboutText").textContent =
    profile.objective;

// ===============================
// Education Section
// ===============================

const educationContainer =
    document.getElementById("educationContainer");

education.forEach((item) => {

    const card = document.createElement("div");

    card.classList.add("glass", "card", "fade-in");

    card.innerHTML = `
        <h3>${item.degree}</h3>
        <h4>${item.college}</h4>
        <p>${item.year}</p>
        <p>${item.details}</p>
    `;

    educationContainer.appendChild(card);
});

// ===============================
// Skills Section
// ===============================

const skillsContainer =
    document.getElementById("skillsContainer");

skills.forEach((skill) => {

    const skillCard = document.createElement("div");

    skillCard.classList.add(
        "glass",
        "skill-card",
        "fade-in"
    );

    skillCard.innerHTML = `
        <i class="fa-solid fa-code"></i>
        <p>${skill}</p>
    `;

    skillsContainer.appendChild(skillCard);
});

// ===============================
// Projects Section
// ===============================

const projectsContainer =
    document.getElementById("projectsContainer");

projects.forEach((project) => {

    const projectCard = document.createElement("div");

    projectCard.classList.add(
        "glass",
        "card",
        "fade-in"
    );

    projectCard.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
    `;

    projectsContainer.appendChild(projectCard);
});

// ===============================
// Experience Section
// ===============================

const experienceContainer =
    document.getElementById("experienceContainer");

experience.forEach((item) => {

    const expCard = document.createElement("div");

    expCard.classList.add("glass", "card", "fade-in");

    expCard.innerHTML = `
        <h3>${item.title}</h3>
        <p>${item.description}</p>
    `;

    experienceContainer.appendChild(expCard);
});

// ===============================
// Contact Section
// ===============================

document.getElementById("phone").textContent =
    contact.phone;

document.getElementById("email").textContent =
    contact.email;

document.getElementById("address").textContent =
    contact.address;

// ===============================
// Dark / Light Mode
// ===============================

const themeToggle =
    document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    const icon = themeToggle.querySelector("i");

    if (document.body.classList.contains("light-mode")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    }

    else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
});

// ===============================
// Active Navbar Highlight
// ===============================

const sections = document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === `#${current}`
        ) {
            link.classList.add("active");
        }
    });
});

// ===============================
// Scroll Animation
// ===============================

const fadeElements =
    document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.2
    }
);

fadeElements.forEach((element) => {
    observer.observe(element);
});

// ===============================
// Contact Form Submit
// ===============================

const form =
    document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Message Sent Successfully!");
});