/* Change this file to get your personal Portfolio */

// Website related settings
const settings = {
  isSplash: false, // Set to false so the original author's splash screen does not appear first.
};

// SEO Related settings
const seo = {
  title: "Muhammad Usman Bin Zahid's Portfolio",
  description:
    "A passionate Software Engineering undergraduate student and Full-Stack Developer focused on building clean, responsive, and impactful web applications.",
  og: {
    title: "Muhammad Usman Bin Zahid Portfolio",
    type: "website",
    url: "https://muhammadusmanbinzahid.vercel.app/",
  },
};

// Home Page
const greeting = {
  title: "Muhammad Usman Bin Zahid",
  logo_name: "UsmanZahid", // Shortened so it fits cleanly next to the mobile menu icon
  nickname: "One Man Army",
  subTitle:
    "Full-Stack Developer skilled in HTML, CSS, JavaScript, and Python, building clean, responsive web applications with modern frameworks and databases like React, Node.js, and PostgreSQL.",
  resumeLink:
    "https://drive.google.com/file/d/1nIUIBUEqf0W_65cYRdBknIsC9_61zaGU/view?usp=sharing",
  portfolio_repository: "https://github.com/musmanbinzahid2007/Portfolio",
  githubProfile: "https://github.com/musmanbinzahid2007",
};

const socialMediaLinks = [
  {
    name: "Github",
    link: "https://github.com/musmanbinzahid2007",
    fontAwesomeIcon: "fa-github",
    backgroundColor: "#181717",
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/muhammad-usman-bin-zahid",
    fontAwesomeIcon: "fa-linkedin-in",
    backgroundColor: "#0077B5",
  },
  {
    name: "Gmail",
    link: "mailto:m.usmanbinzahid2007@gmail.com",
    fontAwesomeIcon: "fa-google",
    backgroundColor: "#D14836",
  },
];

const skills = {
  data: [
    {
      title: "Full-Stack Development",
      fileName: "FullStackImg",
      skills: [
        "⚡ Building responsive, mobile-friendly front-end interfaces using HTML5, CSS3, JavaScript, and React",
        "⚡ Developing back-end APIs, real-time features, and database-driven web applications with Node.js, Fastify, Python, Socket.IO, and PostgreSQL",
        "⚡ Managing version control, testing, and deploying live full-stack projects with Git, GitHub, Vercel, and Netlify",
      ],
      softwareSkills: [
        {
          skillName: "HTML5",
          fontAwesomeClassname: "simple-icons:html5",
          style: {
            color: "#E34F26",
          },
        },
        {
          skillName: "CSS3",
          fontAwesomeClassname: "fa-css3",
          style: {
            color: "#1572B6",
          },
        },
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "simple-icons:javascript",
          style: {
            backgroundColor: "#000000",
            color: "#F7DF1E",
          },
        },
        {
          skillName: "ReactJS",
          fontAwesomeClassname: "simple-icons:react",
          style: {
            color: "#61DAFB",
          },
        },
        {
          skillName: "Node.js",
          fontAwesomeClassname: "logos-nodejs-icon",
          style: {},
        },
        {
          skillName: "Python",
          fontAwesomeClassname: "simple-icons:python",
          style: {
            color: "#3776AB",
          },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: {
            color: "#4169E1",
          },
        },
        {
          skillName: "Git",
          fontAwesomeClassname: "simple-icons:git",
          style: {
            color: "#F05032",
          },
        },
        {
          skillName: "GitHub",
          fontAwesomeClassname: "simple-icons:github",
          style: {
            color: "#181717",
          },
        },
        {
          skillName: "VS Code",
          fontAwesomeClassname: "simple-icons:visualstudiocode",
          style: {
            color: "#007ACC",
          },
        },
      ],
    },
  ],
};

// Education Page
const competitiveSites = {
  competitiveSites: [],
};

const degrees = {
  degrees: [
    {
      title: "University of Engineering and Technology, Taxila",
      subtitle: "Bachelor of Science in Software Engineering",
      logo_path: "uet_taxila_logo.png",
      alt_name: "UET Taxila",
      duration: "2025 - Present",
      descriptions: [
        "⚡ Currently pursuing a Bachelor's degree in Software Engineering at UET Taxila.",
        "⚡ Building a strong foundation in programming fundamentals, web development, and software engineering principles.",
        "⚡ Actively building full-stack web applications using HTML, CSS, JavaScript, React, Node.js, Python, and PostgreSQL.",
      ],
      website_link: "https://www.uettaxila.edu.pk/",
    },
  ],
};

const certifications = {
  certifications: [],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Work, Internship and Volunteership",
  description:
    "I am an undergraduate Software Engineering student focused on building real-world, full-stack web applications. Skilled in HTML, CSS, JavaScript, React, Node.js, Python, and PostgreSQL, I continuously ship responsive front-end interfaces and reliable back-end systems and look forward to contributing to collaborative engineering teams.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Learning & Practice",
      work: true,
      experiences: [
        {
          title: "Full-Stack Developer",
          company: "Undergraduate Student — UET Taxila",
          company_url: "https://github.com/musmanbinzahid2007",
          logo_path: "github_logo.png",
          duration: "2025 - Present",
          location: "Islamabad, Pakistan",
          description:
            "Pursuing a Bachelor of Science in Software Engineering while building full-stack web applications and Python tools—including telehealth platforms and code-watermarking systems. Open to internships, freelance projects, and collaborative engineering opportunities.",
          color: "#0879bf",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "Here are selected full-stack, Python, and front-end projects I have built—ranging from telehealth web applications and code-watermarking tools to responsive literary websites.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Publications",
  description: "",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "usman_profile.png", // Upload usman_profile.png into src/assests/images/
    description:
      "I am available on GitHub, LinkedIn, and Email. Feel free to reach out to me—I will reply within 24 hours. I am always excited to connect, collaborate, and explore new full-stack technologies.",
  },
  blogSection: {
    title: "Blogs",
    subtitle: "",
    link: "",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Address",
    subtitle: "AWT (Army Welfare Trust), Sector D-18, Islamabad",
    locality: "Islamabad",
    country: "Pakistan",
    region: "Islamabad Capital Territory",
    postalCode: "",
    streetAddress: "AWT, Sector D-18",
    avatar_image_path: "address_image.svg",
    location_map_link:
      "https://www.google.com/maps/search/?api=1&query=AWT+D-18+Islamabad",
  },
  phoneSection: {
    title: "",
    subtitle: "",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};
