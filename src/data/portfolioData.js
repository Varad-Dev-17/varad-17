import swagsyncImg1 from '../assets/projects-img/swagsync/swagsync-img_1.png';
import rivayatEventImg from '../assets/projects-img/rivayat-event/rivayat-event-management.png';
import scrollVillaImg from '../assets/projects-img/scroll-villa/scroll-villa.png';
import aevoraImg from '../assets/projects-img/aevora/aevora.png';

export const personalInfo = {
  fullName: "Varad Abhay Mule",
  name: "Varad Mule",
  role: "Full Stack Developer",
  location: "Pune, India",
  phone: "+91 9922055257",
  status: "Available for Hire",
  headline: "Full Stack Developer building robust web systems with Java, Spring Boot, React, and Node.js.",
  bio: "Full Stack Developer with hands-on experience building scalable web applications across Java Full Stack and MERN ecosystems. Focused on RESTful API design, responsive interfaces, role-based security, and clean architecture.",
  about: {
    lead: "Engineering scalable web applications with architectural discipline and clean interfaces.",
    summary: "I build end-to-end web software bridging enterprise Java backends and reactive client applications. My foundation is built on clean code, MVC patterns, granular security, and relational database tuning.",
    bullets: [
      { label: "Backend", text: "Spring Boot, REST APIs, Spring Security RBAC, Node.js & Express" },
      { label: "Frontend", text: "React.js, TypeScript, Vite, Tailwind CSS & Framer Motion" },
      { label: "Data Layer", text: "MySQL (JPA / Hibernate), MongoDB & optimized query schema" },
      { label: "Practices", text: "Clean Architecture, MVC, Docker containerization & MCP tooling" }
    ]
  },
  social: {
    github: "https://github.com/VaradM-17",
    githubDev: "https://github.com/Varad-Dev-17",
    linkedin: "https://linkedin.com/in/varadmule17",
    email: "varadmule17@gmail.com",
    phone: "+91 9922055257"
  }
};

export const skillsData = [
  {
    category: "Languages",
    items: ["Java", "JavaScript (ES6+)", "SQL"]
  },
  {
    category: "Backend & Security",
    items: ["Spring Boot", "Spring Security", "Node.js", "Express.js", "REST APIs", "JWT", "RBAC"]
  },
  {
    category: "Frontend & UI",
    items: ["React.js", "TypeScript", "Tailwind CSS", "HTML5 / CSS3", "Bootstrap"]
  },
  {
    category: "Databases & ORM",
    items: ["MySQL", "MongoDB", "Spring Data JPA", "Hibernate"]
  },
  {
    category: "Tools & Cloud",
    items: ["Git", "GitHub", "Postman", "Swagger", "Maven", "Docker", "Render", "Cloudinary"]
  },
  {
    category: "AI & Modern Stack",
    items: ["Model Context Protocol (MCP)", "Stitch MCP", "Supabase MCP", "Gemini"]
  }
];

export const experienceData = [
  {
    period: "05/2026 – Present",
    role: "Full Stack Developer Intern",
    company: "Cybaem Tech Pvt Ltd",
    tagline: "Web & enterprise software engineering",
    industry: "Software & E-Commerce",
    location: "Pune, India",
    summary: [
      "Building full-stack web applications using Java Full Stack and MERN Stack technologies, contributing directly to e-commerce platforms across product catalogs, authentication, and user management.",
      "Implementing role-based access control (RBAC), RESTful APIs with pagination, structured exception handling, and relational MySQL integration across core modules."
    ],
    points: [
      "Building full-stack web applications using Java Full Stack and MERN Stack technologies.",
      "Contributing to e-commerce platforms with product catalog, authentication, and user management features.",
      "Implementing role-based access control (RBAC), REST APIs, pagination, and exception handling across modules."
    ],
    technologies: ["Java", "Spring Boot", "React.js", "Node.js", "Express.js", "MySQL", "REST APIs"]
  },
  {
    period: "01/2024 – 04/2024",
    role: "Full Stack Java Developer Intern",
    company: "MRND LAB PVT. LTD.",
    tagline: "Desktop & database application engineering",
    industry: "Software Engineering",
    location: "Pune, India",
    summary: [
      "Collaborated within a 4-member engineering team to build a desktop application powered by Java Swing and JDBC, delivering structured employee management workflows.",
      "Implemented update, delete, and view operations connected to MySQL, ensuring reliable database-driven retrieval and responsive form-based user interfaces."
    ],
    points: [
      "Collaborated within a 4-member team to build a Java Swing and JDBC-based desktop application.",
      "Implemented employee management modules with update, delete, and view operations connected to MySQL.",
      "Handled database-driven operations and form-based interfaces ensuring reliable data retrieval."
    ],
    technologies: ["Java", "Java Swing", "JDBC", "MySQL", "SQL Queries"]
  }
];

export const projectsData = [
  {
    id: "swagsync",
    index: "01",
    title: "SwagSync",
    subtitle: "Fashion E-Commerce Platform",
    tags: ["MERN", "E-Commerce"],
    description: "Scalable full-stack e-commerce platform built with MERN stack and Vite. Features JWT & bcrypt authentication with Nodemailer OTP email verification, Cloudinary & Sharp media pipeline, and a Recharts analytics dashboard.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "GSAP", "Cloudinary"],
    image: swagsyncImg1,
    liveUrl: "https://swagsync.onrender.com/",
    github: "https://github.com/Varad-Dev-17/swagsync"
  },
  {
    id: "rivaayat",
    index: "02",
    title: "Rivaayat",
    subtitle: "Event Management Web Application",
    tags: ["React", "TypeScript"],
    description: "High-performance event management web application synchronized with 60fps GSAP ScrollTrigger and Lenis smooth scrolling. Includes modular UI components for event portfolios, catering showcases, and modal dialogs.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "GSAP", "Lenis", "Framer Motion"],
    image: rivayatEventImg,
    liveUrl: "https://rivaayat-events-six.vercel.app/",
    github: "https://github.com/Varad-Dev-17/rivaayat-events"
  },
  {
    id: "secure-blog",
    index: "03",
    title: "Secure Blog System",
    subtitle: "Enterprise Java & Security Architecture",
    tags: ["Spring Boot", "MySQL"],
    description: "Secure RESTful backend for managing posts, comments, and user accounts. Engineered with Spring Boot, JWT authentication, Spring Security RBAC (Admin/User), pagination, and Spring Data JPA with MySQL persistence.",
    technologies: ["Java", "Spring Boot", "Spring Security", "JWT", "MySQL", "Spring Data JPA", "Hibernate"],
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/VaradM-17/my-blog-app"
  },
  {
    id: "scroll-villa",
    index: "04",
    title: "Scroll Villa Real Estate",
    subtitle: "Luxury Real Estate Showcase",
    tags: ["React", "Real Estate"],
    description: "Interactive luxury villa and real estate showcase website featuring smooth scroll-driven animations and responsive property presentation.",
    technologies: ["React.js", "Tailwind CSS", "GSAP", "Lenis"],
    image: scrollVillaImg,
    liveUrl: "https://scroll-villa.vercel.app/"
  },
  {
    id: "aevora",
    index: "05",
    title: "Aevora Real Estate",
    subtitle: "Modern Real Estate Platform",
    tags: ["Web App", "Real Estate"],
    description: "Clean, responsive real estate discovery web application built for modern property browsing and curated architectural listings.",
    technologies: ["React.js", "Tailwind CSS", "Vite"],
    image: aevoraImg,
    liveUrl: "https://aevora-blue.vercel.app/"
  },
  {
    id: "project-6",
    index: "06",
    title: "Employee Portal Suite",
    subtitle: "Java Desktop & Database App",
    tags: ["Java", "JDBC"],
    description: "Structured employee records management application powered by JDBC and MySQL query workflows.",
    technologies: ["Java", "Java Swing", "JDBC", "MySQL"],
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/VaradM-17",
    placeholder: true
  }
];

export const educationData = {
  degree: "Bachelor of Engineering — Computer Engineering",
  institution: "SRTTC Faculty of Engineering",
  location: "Pune, India",
  period: "2021 – 2025",
  metrics: "CGPA: 7.14 | 63.90%",
  coursework: ["Data Structures & Algorithms", "OOP (Java/C++)", "DBMS (MySQL)", "Operating Systems", "Computer Networks", "Software Engineering"]
};

export const certificationsData = [
  { title: "Full Stack Development (Java, React, Spring Boot, MySQL)", issuer: "The Kiran Academy, Pune" },
  { title: "Full Stack Java Developer Course", issuer: "Udemy (Java Guides)" },
  { title: "Core Java Programming", issuer: "Udemy (Telusko)" },
  { title: "SQL Basics to Expert", issuer: "Udemy (The Kiran Academy)" },
  { title: "Git for Beginners", issuer: "Udemy (Telusko)" },
  { title: "Cloud Computing Fundamentals", issuer: "Udemy (Codaming)" }
];

export const heroPhotography = {
  // A clean, genuine developer workstation with code on screen and minimal aesthetic
  url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1600&q=80",
  alt: "Clean minimal developer desk setup with code on screen",
  caption: "Engineering Workspace // Varad Mule"
};
