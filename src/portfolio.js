/* Change this file to get your personal Portfolio */

// Website related settings
const settings = {
  isSplash: false, // Set to false so the original author's splash screen does not appear first.
};

// SEO Related settings
const seo = {
  title: "Muhammad Usman Bin Zahid | Full-Stack Developer in Pakistan",
  description:
    "Full-Stack Developer serving Karachi, Islamabad, Rawalpindi, and clients across Pakistan. Custom websites and React, Node.js, Python & PostgreSQL web apps.",
  og: {
    title: "Muhammad Usman Bin Zahid | Full-Stack Developer",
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
    "Full-Stack Developer helping startups, clinics, and local businesses build fast, responsive websites and custom web applications with React, Node.js, Python, and PostgreSQL. Serving clients in Karachi, Islamabad, Rawalpindi, and remotely across Pakistan.",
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
      title: "Full-Stack Web Development Services",
      fileName: "FullStackImg",
      skills: [
        "⚡ Custom business websites, responsive landing pages, and mobile-friendly front-end interfaces built with HTML5, CSS3, JavaScript, and React",
        "⚡ Full-stack web applications, dashboards, booking portals, REST APIs, real-time chat, and PostgreSQL databases using Node.js, Fastify, Socket.IO, and Python",
        "⚡ Clean Git/GitHub workflows, security-minded setup, live deployment on Vercel and Netlify, plus ongoing updates and maintenance for clients in Karachi, Islamabad, Rawalpindi, and across Pakistan",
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
    "I am an undergraduate Software Engineering student and Full-Stack Developer focused on building real-world web applications. Skilled in HTML, CSS, JavaScript, React, Node.js, Python, and PostgreSQL, I ship responsive front-end interfaces and reliable back-end systems for clients in Karachi, Islamabad, Rawalpindi, and across Pakistan.",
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
    "Selected full-stack, Python, and front-end projects—covering telehealth portals, AST-based code watermarking, and responsive literary web design.",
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
      "I am available on GitHub, LinkedIn, and Email for clients in Karachi, Islamabad, Rawalpindi, and across Pakistan. Feel free to reach out—I reply within 24 hours to discuss your website, web app, or collaboration.",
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
