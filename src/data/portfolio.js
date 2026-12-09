const image = (name) => `/images/general/${name}`;

export const profile = {
  name: "Hazzan Adedotun",
  brand: "DT 'Tech",
  role: "Software Developer | Full Stack Developer",
  headline: "Software Developer | Full Stack Developer",
  summary:
    "Software developer with practical experience building full-stack applications, from frontend interfaces and backend APIs to database modelling, authentication, integration, and deployment.",
  email: "dotmanhazzan@gmail.com",
  phone: "+234 816 559 6993",
  location: "Nigeria",
  education: "B.Eng. Computer Engineering, University of Maiduguri, 2025",
  avatar: "/images/profile/portfolio.jpeg",
  aboutImage: "/images/profile/testpic2.jpeg",
  resumeUrl: "",
  socials: [
    { label: "GitHub", href: "https://github.com/Engrdotman" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/hazzan-lawal-434326354" },
    { label: "Twitter", href: "https://x.com/engrdotman_" },
    { label: "WhatsApp", href: "https://wa.me/2348165596993" },
  ],
};

export const stats = [
  { label: "Frontend", value: "React" },
  { label: "Backend", value: "Python · Django" },
  { label: "Database", value: "PostgreSQL · SQLite" },
];

export const skills = [
  ...["HTML5", "CSS3", "JavaScript", "React"].map((name) => ({ name, group: "Frontend" })),
  ...["Python", "Django", "REST APIs"].map((name) => ({ name, group: "Backend" })),
  ...["PostgreSQL", "SQLite", "Database modelling"].map((name) => ({ name, group: "Database" })),
  ...["Authentication", "Role-Based Access Control", "Git and GitHub", "API integration", "Deployment fundamentals", "Debugging", "Software testing fundamentals"].map((name) => ({ name, group: "Other" })),
];

export const projects = [
  {
    id: "connect-chat",
    title: ".connect Chat Platform",
    category: "Realtime Product",
    featured: true,
    image: "/images/projects/chatappk.png",
    description:
      "A real-time chat application with Django, WebSockets, media sharing, groups, stories, and a premium React interface.",
    technologies: ["React", "Django", "Channels", "WebSocket", "PostgreSQL"],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "portfolio-platform",
    title: "Full-Stack Portfolio Platform",
    category: "SaaS Portfolio",
    featured: true,
    image: image("myportf.png"),
    description:
      "A premium portfolio platform with dynamic content, admin management, project CRUD, and scalable API architecture.",
    technologies: ["React", "Vite", "Express", "PostgreSQL"],
    githubUrl: "",
    liveUrl: "https://myportfoliov2-seven-olive.vercel.app",
  },
  {
    id: "edustacked",
    title: "EDUstacked",
    category: "Education Platform",
    featured: true,
    image: "/images/projects/edustacked/edushome.png",
    description:
      "A multi-tenant school management platform designed for Nigerian schools, with modular school operations, role-based access and payment/credit workflows.",
    technologies: ["React", "Python", "Django", "PostgreSQL"],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "hospital-management-system",
    title: "MTA Hotel Management System",
    category: "Hotel Management Software",
    featured: true,
    image: "/images/projects/mta-hotel/mta.png",
    description:
      "A hotel management application focused on front-desk operations, guest records, room and stay management, billing, invoices and role-based access.",
    technologies: ["Django", "SQLite", "PostgreSQL planned for production"],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "bq-gadget-outlet",
    title: "BQ Gadget Outlet",
    category: "Receipt Generation SaaS",
    featured: true,
    image: "/images/projects/bq-gadget-outlet/bq recp.png",
    description:
      "A receipt-generation application featuring tenant-aware workflows, authentication, administrative usage tracking and PDF receipt generation.",
    technologies: [],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "university-landing",
    title: "University Landing Page",
    category: "Marketing Site",
    featured: false,
    image: image("project1pic.png"),
    description:
      "A responsive university landing page with modern sections, clean visual hierarchy, and polished interactions.",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Engrdotman/University-Landing-Page-Executive-Education-",
    liveUrl: "",
  },
  {
    id: "quiz-app",
    title: "Quiz App",
    category: "Desktop App",
    featured: false,
    image: image("quizpic.png"),
    description:
      "A simple quiz application with multiple-choice questions, scoring logic, and clean interface structure.",
    technologies: ["Python", "Tkinter"],
    githubUrl: "https://github.com/Engrdotman/quizapp",
    liveUrl: "",
  },
  {
    id: "guessing-game",
    title: "Number Guessing Game",
    category: "Desktop App",
    featured: false,
    image: image("guessgame.png"),
    description:
      "A Python number guessing game focused on simple game logic, input validation, and a friendly user flow.",
    technologies: ["Python", "Tkinter"],
    githubUrl: "https://github.com/Engrdotman/authentication-webpage",
    liveUrl: "",
  },
];

export const timeline = [
  {
    period: "2025",
    title: "B.Eng. Computer Engineering",
    points: [
      "University of Maiduguri",
    ],
  },
  {
    period: "Project work",
    title: "EDUstacked",
    points: [
      "Multi-tenant school management platform for Nigerian schools",
      "Modular school operations, role-based access and payment/credit workflows",
    ],
  },
  {
    period: "Project work",
    title: "MTA Hotel Management System",
    points: [
      "Hotel operations covering guest records, room and stay management, billing and invoices",
      "Role-based access; SQLite implementation with PostgreSQL planned for production",
    ],
  },
  {
    period: "Project work",
    title: "BQ Gadget Outlet",
    points: [
      "Receipt-generation SaaS with tenant-aware workflows and authentication",
      "Administrative usage tracking and PDF receipt generation",
    ],
  },
];

export const gallery = [
  {
    src: "/images/gallery/photo/LAM_2322.jpg",
    alt: "Hazzan Adedotun with a friend at a celebration",
    caption: "When i was given an award at the CPE dinner party.",
  },
  {
    src: "/images/gallery/photo/LAM_2052.jpg",
    alt: "Friends gathered around a table at an event",
    caption: "A relaxed moment at a gathering with friends.",
  },
  {
    src: "/images/gallery/photo/LAM_1804.jpg",
    alt: "Hazzan Adedotun and friends beneath a floral arch",
    caption: "The Walking-in to the CPE dinner party beneath a floral arch.",
  },
  {
    src: "/images/gallery/photo/LAM_1753.jpg",
    alt: "Computer Engineering graduates at the University of Maiduguri",
    caption: "Celebrating with fellow Computer Engineering graduates at the University of Maiduguri.",
  },
];

export const services = [
  "Full-stack web app development",
  "React dashboards and admin systems",
  "Django REST API design",
  "PostgreSQL data modeling",
  "Portfolio and SaaS landing pages",
  "Realtime chat and collaboration features",
];

export const testimonials = [
];
