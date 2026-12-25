// ─────────────────────────────────────────────
// Mrittick Deb — Portfolio Data Configuration
// Edit this file to update all portfolio content
// ─────────────────────────────────────────────

export const personalInfo = {
  name: "Mrittick Deb",
  firstName: "Mrittick",
  lastName: "Deb",
  roles: [
    "Software Testing Engineer",
    "Full Stack Developer",
    "AI/ML & RAG Engineer",
    "React Native & Flutter Developer",
    "Open Source Contributor",
    "Competitive Programmer",
  ],
  bio: `I’m a Computer Science engineer currently working as a Software Testing Engineer at Econship Tech Private Limited, focused on AI-driven test automation, full-stack platforms, real-time architectures, and applied AI. My work spans scalable web systems, agentic RAG research platforms, collaborative interview simulators, and cross-platform mobile applications (React Native & Flutter).\n\nI specialize in designing resilient backend infrastructures, low-latency event systems, automated Playwright/Appium pipelines, and end-to-end products that move from concept to production. Alongside engineering, I build practical AI features such as semantic retrieval, LLM orchestration, and automated quality engineering.\n\nOutside product building, I sharpen problem-solving through competitive programming (1000+ DSA problems), write systems engineering deep dives on Medium, and deepen security thinking on TryHackMe.`,
  location: "Navi Mumbai, Maharashtra, India",
  email: "debmrittick@gmail.com",
  resumeUrl: "https://drive.google.com/file/d/1r54wCGia9axjqGmvNb7iHxcHk2pC6W_S/view?usp=sharing",
};

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/mrittickdeb", icon: "github" },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/mrittick-deb-600763275/",
    icon: "linkedin",
  },
  {
    name: "Medium",
    url: "https://medium.com/@lordinsane",
    icon: "medium",
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/lord_insane/",
    icon: "leetcode",
  },
  {
    name: "Codeforces",
    url: "https://codeforces.com/profile/lord_insane",
    icon: "codeforces",
  },
  {
    name: "GeeksforGeeks",
    url: "https://www.geeksforgeeks.org/profile/lord_insane",
    icon: "gfg",
  },
  {
    name: "TakeUforward",
    url: "https://takeuforward.org/profile/lord_insane",
    icon: "takeuf",
  },
  {
    name: "Code360",
    url: "https://www.naukri.com/code360/profile/lordinsane",
    icon: "code360",
  },
  {
    name: "TryHackMe",
    url: "https://tryhackme.com/p/lordinsane",
    icon: "tryhackme",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/insane_hustler07/",
    icon: "instagram",
  },
  {
    name: "Twitter",
    url: "https://x.com/lord_insane69",
    icon: "twitter",
  },
  {
    name: "Email",
    url: "mailto:debmrittick@gmail.com",
    icon: "email",
  },
];

export const stats = [
  { label: "Projects Built", value: 8, suffix: "+" },
  { label: "LeetCode Contests", value: 25, suffix: "%", prefix: "Top " },
  { label: "TryHackMe", value: 7, suffix: "%", prefix: "Top " },
  { label: "CGPA", value: 8.3, suffix: "/10", decimals: 2 },
];

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "C++" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Dart" },
      { name: "Python" },
      { name: "C" },
    ],
  },
  {
    category: "Frontend & Mobile",
    skills: [
      { name: "React.js 18" },
      { name: "Next.js" },
      { name: "React Native" },
      { name: "Tailwind CSS" },
      { name: "Flutter 3.13+" },
      { name: "Bloc" },
      { name: "Riverpod" },
      { name: "Hive" },
    ],
  },
  {
    category: "Backend & Real-Time",
    skills: [
      { name: "Node.js 18+" },
      { name: "Express.js" },
      { name: "RESTful API" },
      { name: "Socket.io" },
      { name: "WebSocket" },
      { name: "WebRTC" },
      { name: "BullMQ" },
      { name: "LiveKit" },
      { name: "Yjs" },
      { name: "JWT" },
      { name: "OAuth 2.0" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "SQLite/SQLCipher" },
      { name: "SSMS" },
    ],
  },
  {
    category: "DevOps & Tooling",
    skills: [
      { name: "Docker" },
      { name: "Docker Compose" },
      { name: "GitHub Actions" },
      { name: "Jenkins" },
      { name: "Nginx" },
      { name: "AWS" },
      { name: "Git" },
      { name: "Linux" },
      { name: "Claude Code" },
    ],
  },
  {
    category: "Testing",
    skills: [
      { name: "Playwright" },
      { name: "Selenium" },
      { name: "Appium" },
      { name: "Jest" },
      { name: "Postman API" },
    ],
  },
  {
    category: "AI/ML",
    skills: [
      { name: "LangChain" },
      { name: "LangGraph" },
      { name: "HuggingFace" },
      { name: "Scikit-Learn" },
      { name: "TensorFlow" },
      { name: "PyTorch" },
      { name: "RAG Pipelines" },
    ],
  },
];

export interface Experience {
  company: string;
  role: string;
  duration: string;
  isActive: boolean;
  bullets: string[];
}

export const experiences: Experience[] = [
  {
    company: "Econship Tech Private Limited",
    role: "Software Testing Engineer (Full-Time) · Navi Mumbai",
    duration: "Sep 2026 – Present",
    isActive: true,
    bullets: [
      "Built end-to-end web and mobile automation frameworks with AI-assisted test generation and self-healing flows",
      "Automated REST API validation suites and complex SQL verification checks to safeguard backend integrity",
      "Engineered reusable test utilities and fixtures to accelerate debugging and streamline CI releases",
      "Technologies: Playwright, Appium, TypeScript, JavaScript, Python, MySQL, SSMS, Postman API, Claude Code",
    ],
  },
  {
    company: "AASAMEDCHEM",
    role: "Software Development Intern (Full-Stack Developer) · Jalandhar",
    duration: "Jun 2026 – Aug 2026",
    isActive: false,
    bullets: [
      "Authored 7 mentorship docs and integrated a real-time admin notification engine across the marketplace using Pusher WebSockets",
      "Built an admin broadcast engine, direct chat routing, order lifecycle tracking, and role-based access controls",
      "Implemented a debounced abort fetcher to resolve severe query race conditions, and fixed Pusher duplication, UI layouts, merge conflicts, and unit conversion logic",
      "Technologies: Next.js, TypeScript, Prisma, Neon Postgres, NextAuth.js, Pusher, Zod",
    ],
  },
  {
    company: "Rmia Health Care (OPC) Pvt. Ltd.",
    role: "Full-Stack Developer (Contract) · Remote",
    duration: "Dec 2025 – Mar 2026",
    isActive: false,
    bullets: [
      "Built RMDOCTO, a healthcare app with OTP auth for 100+ staff and real-time tracking (rmdocto.in · Play Store)",
      "Built APIs for inventory, rosters, and attendance logs, cutting manual effort by ~60%",
      "Technologies: MongoDB, Node.js, Next.js, Express.js, React Native, Tailwind CSS",
    ],
  },
  {
    company: "Aossie — Resonate App",
    role: "Open-Source Flutter Contributor · Remote",
    duration: "Nov 2025 – Apr 2026",
    isActive: false,
    bullets: [
      "Delivered reusable Flutter UI components per Material Design 3, improving codebase consistency",
      "Fixed 3+ critical widget tree defects — layout overflow, state, and gesture issues",
      "Raised 3 PRs via structured GitHub workflows with well-documented, quality-focused fixes",
    ],
  },
];

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  downloadUrl?: string;
  image?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    title: "AI-Powered Leave Management — Multi-Tenant RBAC Workflow Engine",
    description:
      "Created React dashboard with role-based views (Admin/Manager/Employee), form validation, and live status notifications. Built Node.js REST API with JWT + RBAC middleware, Cloudinary file uploads, and AES-256 encrypted storage. Architected Socket.io real-time alerts with <500ms delivery, Redis offline queuing, and Brevo SMTP email fallback.",
    techStack: [
      "React.js",
      "Node.js",
      "MongoDB",
      "Socket.io",
      "Redis",
      "PostgreSQL",
      "Cloudinary",
      "Docker",
    ],
    githubUrl: "https://github.com/mrittickdeb/Leave-Manager",
    liveUrl: "https://leave-manager-mu.vercel.app/dashboard",
    image: "/projects/leavemanager.png",
    featured: true,
  },
  {
    title: "ResearchGPT — Agentic RAG System for Large-Scale Research Synthesis",
    description:
      "Developed React.js frontend with agentic query UI, streaming LLM responses, and markdown-rendered citation cards. Constructed Node.js REST API with RAG pipeline, OpenAI embeddings, MongoDB vector store, and JWT auth. Deployed via Docker + Nginx with Redis semantic cache achieving <3s end-to-end latency.",
    techStack: [
      "React.js",
      "Node.js",
      "MongoDB",
      "Redis",
      "OpenAI API",
      "LangChain",
      "Docker",
      "Nginx",
    ],
    githubUrl: "https://github.com/mrittickdeb/ResearchGPT",
    liveUrl: "https://researchgpt-demo.vercel.app",
    image: "/projects/researchgpt.png",
    featured: true,
  },
  {
    title: "PrepSync — Real-Time Technical Interview Simulation Platform",
    description:
      "Architected AI interview simulation platform with WebRTC peer rooms, collaborative editor, and Socket.io event bus. Built Node.js backend with Yjs CRDT sync, Redis pub/sub, LiveKit SFU, and JWT-secured REST API. Deployed Groq Llama 3.3 70B pipeline generating 6-dimension scored reports in <10s with async summariser.",
    techStack: [
      "React.js",
      "Node.js",
      "MongoDB",
      "Socket.io",
      "WebRTC",
      "LiveKit",
      "Yjs CRDT",
      "Redis",
      "Docker",
    ],
    githubUrl: "https://github.com/mrittickdeb/PrepSync",
    liveUrl: "https://prepsync-demo.vercel.app",
    image: "/projects/prepsync.png",
    featured: true,
  },
  {
    title: "Deliberate — Debate Platform with Real-Time Fallacy Detection",
    description:
      "Developed Flutter UI with threaded debate feeds, argument cards, live fallacy badges, and animated cooldown indicators. Launched Node.js WebSocket backend with NLP fallacy detection (ad hominem, straw man) reducing incidence by 40%. Implemented Riverpod state management with optimistic UI updates and offline-aware sync via Redis queue on AWS EC2.",
    techStack: [
      "Flutter 3.13+",
      "Dart 3.0+",
      "Node.js",
      "MongoDB",
      "WebSocket",
      "Redis",
      "Riverpod",
      "AWS EC2",
    ],
    githubUrl: "https://github.com/mrittickdeb/DeliberateApp",
    downloadUrl: "https://github.com/mrittickdeb/DeliberateApp",
    image: "/projects/deliberate.png",
    featured: false,
  },
  {
    title: "Offline-First Task Manager — Conflict-Free Sync with Bloc",
    description:
      "Assembled Flutter UI with Bloc-driven task boards, priority filters, offline badge indicators, and FCM push notifications. Configured Node.js REST API with PostgreSQL row versioning, JWT auth, and ETag-based optimistic concurrency control. Established SQLCipher local DB with conflict-free sync achieving 99.9% convergence within 5s post-reconnect.",
    techStack: [
      "Flutter 3.13+",
      "Dart 3.0+",
      "Bloc",
      "Node.js",
      "PostgreSQL",
      "SQLite/SQLCipher",
      "Docker",
      "FCM",
    ],
    githubUrl: "https://github.com/mrittickdeb/Offline-First-Task-Manager",
    downloadUrl: "https://github.com/mrittickdeb/Offline-First-Task-Manager",
    image: "/projects/taskmanager.png",
    featured: false,
  },
  {
    title: "FinFlow — Personal Finance Tracker",
    description:
      "Bloomberg-meets-Revolut fintech dashboard with real-time transaction tracking, Recharts visualizations, Firebase auth, and seamless dark/light mode.",
    techStack: [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "Firebase",
      "Recharts",
      "Lucide React",
    ],
    githubUrl: "https://github.com/mrittickdeb/FINFLOW",
    liveUrl: "https://finflow-cyan.vercel.app/",
    image: "/projects/expensetracker.png",
    featured: false,
  },
  {
    title: "Lumina — Smart Study Planner",
    description:
      "Privacy-focused academic planner with schedule conflict detection, progress analytics, and a unique hand-crafted journal aesthetic — zero dependencies, runs entirely in the browser.",
    techStack: ["Vanilla JavaScript", "HTML5", "CSS3", "LocalStorage"],
    githubUrl: "https://github.com/mrittickdeb/Lumina-SmartStudyPlanner",
    liveUrl: "https://lumina-study-planner.vercel.app/",
    image: "/projects/lumina.png",
    featured: false,
  },
  {
    title: "Student Depression Risk Prediction",
    description:
      "Recall-optimized ML screening system trained on 27,901 records using XGBoost with SMOTE balancing, SHAP explainability, and gender-based fairness evaluation for early mental health detection.",
    techStack: [
      "Python",
      "XGBoost",
      "Scikit-Learn",
      "SHAP",
      "SMOTE",
      "Pandas",
      "NumPy",
    ],
    githubUrl:
      "https://github.com/mrittickdeb/STUDENT-DEPRESSION-PREDICTION-MODEL",
    liveUrl:
      "https://student-depression-prediction-model-mrittickdeb.streamlit.app/",
    image: "/projects/studentdepression.jpg",
    featured: false,
  },
];

export const education = {
  degree: "Bachelor of Technology — Computer Science & Engineering",
  university: "Lovely Professional University",
  location: "Punjab, India",
  duration: "Aug 2023 – Present",
  cgpa: "8.30 / 10",
};

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  url: string;
  image: string;
}

export const certifications: Certification[] = [
  {
    title: "AI Foundations Associate",
    issuer: "Oracle Cloud Infrastructure",
    date: "Oct 2025",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=49B6784C05EFEFA38FE0F5D4DBFE232903EF915B2B03F97E54E0338BEC39C500",
    image: "/certs/ai-foundations.jpg",
  },
  {
    title: "Cloud Data Platform",
    issuer: "Oracle",
    date: "Feb 2026",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=496BED4757E365C007848BEF14BBA592A8CC9240FE35578A96D0E70AF359D998",
    image: "/certs/cloud-data-platform.jpg",
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL, IIT Kharagpur",
    date: "May 2025",
    url: "https://drive.google.com/file/d/1f5QGbEuuKE8jHdmWyzmEMidhn_qaLmPP/view?usp=drive_link",
    image: "/certs/cloud-computing.jpg",
  },
  {
    title: "Digital Systems: From Logic Gates to Processors",
    issuer: "Universitat Autònoma de Barcelona",
    date: "Oct 2024",
    url: "https://coursera.org/share/17cafb1810c3ddaffeafa7d9f16b85a0",
    image: "/certs/digital-systems.jpg",
  },
  {
    title: "Computer Communications Specialization",
    issuer: "University of Colorado",
    date: "Oct 2024",
    url: "https://www.coursera.org/account/accomplishments/specialization/BUDCDN1K66Y9?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=s12n",
    image: "/certs/computer-communications.jpg",
  },
];

export interface Achievement {
  title: string;
  description: string;
  icon: string;
}

export const achievements: Achievement[] = [
  {
    title: "Centific Premier Hackathon 2.0",
    description:
      "Selected (Aegis.ai Challengers) after clearing the AI Systems Engineering hiring test; invited to build production-grade AI agents in Hyderabad",
    icon: "rocket",
  },
  {
    title: "The Big Code 2026 — Google",
    description:
      "Advanced to Round 1, ranking among the Top 15,000 participants nationwide",
    icon: "sparkles",
  },
  {
    title: "LeetCode — Global Top 25%",
    description:
      "Global Elite Top 25% in contests with 1000+ DSA problems solved across LeetCode, Codeforces & GFG",
    icon: "trophy",
  },
  {
    title: "TryHackMe — Top 7%",
    description:
      "Ranked among 4M+ global users with strong command over Networks, Linux & Web Security",
    icon: "shield",
  },
  {
    title: "Open Source Contributor",
    description:
      "Active contributor to Aossie's Resonate Flutter project on GitHub",
    icon: "gitBranch",
  },
];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
