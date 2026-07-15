// Central source of truth for all resume-derived content.
// Update this file to change content across the entire site.

export const personal = {
  name: "Yogasri K",
  initials: "YK",
  role: "Computer Science Engineering Student",
  tagline: "Full Stack Developer",
  rotatingRoles: [
    "Full Stack Developer",
    "MERN Stack Engineer",
    "Cloud & DevOps Enthusiast",
    "ML Explorer",
  ],
  objective:
    "Computer Science Engineering student with strong fundamentals in full stack web development, programming, and database management. Hands-on experience building responsive web applications using modern technologies. Eager to apply technical skills through practical learning to solve real-world challenges and contribute innovative solutions.",
  email: "yogakali01@gmail.com",
  phone: "+91 8124022153",
  linkedin: "https://www.linkedin.com/in/yogasri-k-730378290",
  github: "https://github.com/yogasrik12",
  location: "Thiruppalaikudi, Ramanathapuram, Tamil Nadu",
  dob: "22 November 2005",
  resumeFile: "/resume.pdf",
};

export const education = [
  {
    id: "edu-1",
    degree: "B.E. Computer Science Engineering",
    institution: "Kumaraguru College of Technology",
    duration: "2023 – 2027",
    detail: "CGPA 8.71",
  },
  {
    id: "edu-2",
    degree: "Higher Secondary Education (HSE)",
    institution: "Government Model Higher Secondary School, Thiruppalaikudi",
    duration: "2023",
    detail: "91%",
  },
  {
    id: "edu-3",
    degree: "SSLC",
    institution: "Government Model Higher Secondary School, Thiruppalaikudi",
    duration: "2021",
    detail: "Pass",
  },
];

export const skillGroups = [
  {
    id: "programming",
    label: "Programming",
    skills: [
      { name: "C", level: 80 },
      { name: "Python", level: 82 },
      { name: "Java (OOPs)", level: 78 },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 88 },
      { name: "JavaScript", level: 82 },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      { name: "Node.js", level: 75 },
      { name: "Express (MERN)", level: 72 },
    ],
  },
  {
    id: "database",
    label: "Database",
    skills: [
      { name: "MongoDB", level: 78 },
      { name: "MySQL", level: 76 },
      { name: "SQLite", level: 70 },
    ],
  },
  {
    id: "devops-cloud",
    label: "DevOps & Cloud",
    skills: [
      { name: "Docker", level: 68 },
      { name: "Kubernetes", level: 60 },
      { name: "Jenkins", level: 62 },
      { name: "Prometheus & Grafana", level: 58 },
      { name: "AWS", level: 70 },
    ],
  },
  {
    id: "tools",
    label: "Tools & Version Control",
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 85 },
    ],
  },
];

export const softSkills = [
  "Good listening skills",
  "Problem-solving ability",
  "Quick learner",
  "Effective time management",
  "Willingness to learn and improve",
  "Strong team coordination",
];

export const projects = [
  {
    id: "truck-management-system",
    title: "Truck Management System",
    summary:
      "A web-based logistics platform for real-time fleet tracking and route planning.",
    description:
      "Developed a web-based logistics system using HTML, CSS, and JavaScript. Integrated Leaflet.js and OpenStreetMap for real-time vehicle tracking with live weather updates, improving route planning and fleet efficiency through an interactive dashboard.",
    tech: ["HTML", "CSS", "JavaScript", "Leaflet.js", "OpenStreetMap"],
    features: [
      "Real-time vehicle tracking on an interactive map",
      "Live weather overlay for route conditions",
      "Optimized route planning dashboard",
      "Fleet efficiency analytics",
    ],
    github: "https://github.com/yogasrik12",
    demo: "",
    accent: "teal",
  },
  {
    id: "dinesphere-flavorseat",
    title: "DineSphere – FlavorSeat",
    summary:
      "A smart restaurant web app for table booking, ordering, and dietary-based filtering.",
    description:
      "A smart restaurant web application that enables table booking, dietary-based menu filtering, food ordering, and a reward system to enhance user experience. Built using HTML, CSS, JavaScript, Node.js, and MongoDB, with dynamic UI updates and efficient backend data management.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"],
    features: [
      "Table booking with live availability",
      "Dietary-based menu filtering",
      "Online food ordering flow",
      "Reward system for repeat customers",
    ],
    github: "https://github.com/yogasrik12",
    demo: "",
    accent: "gold",
  },
  {
    id: "brand-sales-growth-ml",
    title: "Brand Sales Growth Analysis (ML)",
    summary:
      "Machine learning analysis of customer purchase behavior across digital platforms.",
    description:
      "Analyzed customer purchase behavior across digital platforms using data preprocessing and classification techniques. Applied FP-Growth to identify key sales drivers and high-value channels, delivering insights to support data-driven marketing decisions.",
    tech: ["Python", "Data Preprocessing", "Classification", "FP-Growth"],
    features: [
      "Data preprocessing pipeline for purchase records",
      "Classification models for channel performance",
      "FP-Growth based association mining",
      "Insight reporting for marketing decisions",
    ],
    github: "https://github.com/yogasrik12",
    demo: "",
    accent: "teal",
  },
  {
    id: "vaccination-reminder",
    title: "Vaccination Reminder",
    summary:
      "An Android app for managing vaccination records with automated reminders.",
    description:
      "Developed an Android app using Java and SQLite to manage vaccination records with full CRUD operations. Implemented automated reminders using notifications and background processing for timely immunization tracking.",
    tech: ["Java", "Android", "SQLite"],
    features: [
      "CRUD-based vaccination record management",
      "Automated notification reminders",
      "Background processing for scheduling",
      "Immunization history tracking",
    ],
    github: "https://github.com/yogasrik12",
    demo: "",
    accent: "gold",
  },
  {
    id: "fitcircle-devops",
    title: "FitCircle – Fitness Tracking (DevOps)",
    summary:
      "A cloud-native MERN fitness app with a full CI/CD and monitoring pipeline.",
    description:
      "Built a cloud-native MERN application integrated with Docker, Kubernetes, Jenkins, Prometheus, and Grafana to achieve automated deployment, monitoring, scalability, and secure user management.",
    tech: ["MongoDB", "Express", "React", "Node.js", "Docker", "Kubernetes", "Jenkins", "Prometheus", "Grafana"],
    features: [
      "Containerized microservices with Docker & Kubernetes",
      "Automated CI/CD pipeline via Jenkins",
      "Live monitoring dashboards with Prometheus & Grafana",
      "Secure, scalable user management",
    ],
    github: "https://github.com/yogasrik12",
    demo: "",
    accent: "teal",
  },
];

export const experience = [
  {
    id: "exp-1",
    role: "Cloud Virtual Internship",
    org: "AICTE & Eduskills (AWS Academy)",
    period: "Virtual Internship",
    description:
      "Gained hands-on experience in cloud computing fundamentals, AWS services, cloud infrastructure, deployment, and management, strengthening practical knowledge of real-world cloud applications.",
  },
  {
    id: "exp-2",
    role: "Web Development Internship",
    org: "ShadowFox",
    period: "Internship",
    description:
      "Developed a beginner-level portfolio website and an intermediate e-commerce portal, gaining hands-on experience in frontend development, project structuring, and real-world web application design.",
  },
  {
    id: "exp-3",
    role: "Generative AI Virtual Internship",
    org: "AICTE & Eduskills (Google Cloud)",
    period: "Virtual Internship",
    description:
      "Gained hands-on exposure to Generative AI and cloud-based AI tools, strengthening understanding of AI/ML services and real-world AI applications.",
  },
  {
    id: "exp-4",
    role: "Flutter-Based Android Energy Audit Internship",
    org: "Earthonomic Engineer",
    period: "Internship",
    description:
      "Developed an energy auditing application with room-wise data entry and dashboard summaries. Integrated real campus building and equipment data with Excel report generation to analyze energy usage efficiently.",
  },
];

export const achievements = [
  {
    id: "ach-1",
    title: "PRODVISION — VisionX Hackathon 2025",
    description:
      "Built a production forecasting system using Machine Learning and Time Series Analysis. Developed predictive models and anomaly detection techniques to improve production planning and decision-making.",
  },
  {
    id: "ach-2",
    title: "Mahatma Gandhi Merit Scholarship",
    description:
      "Awarded for three consecutive academic years (2023–24, 2024–25, 2025–26) at Kumaraguru College of Technology in recognition of outstanding academic performance, dedication, and consistent excellence.",
  },
];

export const certificates = [
  { id: "cert-1", title: "Introduction to Python", issuer: "Data Flair" },
  { id: "cert-2", title: "HTML and CSS in Depth", issuer: "Meta (Coursera)" },
  { id: "cert-3", title: "Database and SQL", issuer: "Infosys Springboard" },
  { id: "cert-4", title: "C++ and Java Training Crash Course", issuer: "Udemy" },
  {
    id: "cert-5",
    title: "Software Engineering: Modeling Software Systems using UML",
    issuer: "Coursera",
  },
  {
    id: "cert-6",
    title: "AWS Academy Graduate — Cloud Foundations",
    issuer: "AWS Academy",
  },
  { id: "cert-7", title: "Agile Scrum Master", issuer: "Simplilearn" },
];

export const languages = [
  { name: "Tamil", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "German", level: "A1 Level" },
];

export const interests = [
  "Problem solving using Java and C",
  "Cooking",
  "Team collaboration and group work",
  "Stitching traditional garments",
  "Reading classic Indian stories",
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];
