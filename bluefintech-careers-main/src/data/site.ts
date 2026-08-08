import type { LucideIcon } from "lucide-react";
import {
  Braces,
  Coffee,
  Cpu,
  Smartphone,
  Globe,
  LayoutTemplate,
  BarChart3,
  Brain,
  PieChart,
  Database,
  PenTool,
  Users,
  Megaphone,
  ShieldCheck,
} from "lucide-react";

export type Category =
  | "Programming"
  | "Web Development"
  | "Data & AI"
  | "Design"
  | "Marketing"
  | "HR"
  | "Cybersecurity";

export const CATEGORIES: Category[] = [
  "Programming",
  "Web Development",
  "Data & AI",
  "Design",
  "Marketing",
  "HR",
  "Cybersecurity",
];

export type Level = "Beginner" | "Intermediate" | "Advanced";

export type Program = {
  slug: string;
  name: string;
  category: Category;
  icon: LucideIcon;
  short: string;
  duration: string;
  weeks: number;
  level: Level;
  mode: "Online";
  certificate: boolean;
  featured?: boolean;
  company: string;
  stipend: string;
  location: string;
  openings: number;
  deadline: string;
  skills: string[];
  overview: string;
  learn: string[];
  tools: string[];
  eligibility: string[];
  responsibilities: string[];
  projects: string[];
  benefits: string[];
};

const base = {
  eligibility: [
    "Students, freshers and final-year candidates from any stream",
    "Basic computer literacy and a laptop with internet access",
    "Commitment of 8-10 hours per week",
  ],
  responsibilities: [
    "Attend mentor-led live sessions and complete weekly tasks",
    "Build and submit assigned real-world projects",
    "Participate in code/design reviews and team stand-ups",
    "Document your work and present a final capstone",
  ],
  benefits: [
    "Verified internship certificate",
    "Letter of recommendation for top performers",
    "Portfolio-ready projects",
    "Resume and interview preparation",
    "Placement assistance and career guidance",
  ],
};

export const PROGRAMS: Program[] = [
  {
    slug: "python-programming",
    name: "Python Programming",
    category: "Programming",
    icon: Braces,
    short: "Master Python fundamentals, OOP and automation through hands-on builds.",
    duration: "4 weeks",
    weeks: 4,
    level: "Beginner",
    mode: "Online",
    certificate: true,
    featured: true,
    company: "BlueFinTech Labs",
    stipend: "₹5,000 - ₹8,000 / month",
    location: "Remote",
    openings: 40,
    deadline: "30 Sep 2026",
    skills: ["Python", "OOP", "APIs", "Automation"],
    overview:
      "A practical Python internship that takes you from syntax to shipping automation tools and REST-backed apps. You work on graded weekly assignments and a capstone reviewed by a mentor.",
    learn: [
      "Core syntax, data structures and control flow",
      "Object-oriented design and modular code",
      "File handling, error handling and testing",
      "Working with REST APIs and databases",
      "Automation scripting and packaging",
    ],
    tools: ["Python 3", "VS Code", "Git", "Pytest", "FastAPI", "SQLite"],
    projects: ["Expense tracker CLI", "Web scraper with reports", "REST API for a bookstore"],
    ...base,
  },
  {
    slug: "java-development",
    name: "Java Development",
    category: "Programming",
    icon: Coffee,
    short: "Build enterprise-grade backends with Java, OOP and Spring Boot basics.",
    duration: "4 weeks",
    weeks: 4,
    level: "Intermediate",
    mode: "Online",
    certificate: true,
    featured: true,
    company: "BlueFinTech Enterprise",
    stipend: "₹6,000 - ₹10,000 / month",
    location: "Remote / Hyderabad",
    openings: 25,
    deadline: "12 Oct 2026",
    skills: ["Java", "Spring Boot", "MySQL", "REST"],
    overview:
      "Learn production Java: collections, concurrency and clean OOP, then build and deploy a Spring Boot REST service backed by MySQL.",
    learn: [
      "Java syntax, collections and streams",
      "Object-oriented and SOLID design",
      "Spring Boot controllers, services and repositories",
      "JDBC/JPA with MySQL",
      "Unit testing with JUnit",
    ],
    tools: ["Java 17", "Spring Boot", "Maven", "MySQL", "Postman", "IntelliJ IDEA"],
    projects: ["Library management API", "Employee payroll service", "Student portal backend"],
    ...base,
  },
  {
    slug: "cpp-programming",
    name: "C++ Programming",
    category: "Programming",
    icon: Cpu,
    short: "Strengthen DSA and systems thinking with modern C++.",
    duration: "4 weeks",
    weeks: 4,
    level: "Beginner",
    mode: "Online",
    certificate: true,
    company: "BlueFinTech Labs",
    stipend: "Performance based",
    location: "Remote",
    openings: 30,
    deadline: "28 Sep 2026",
    skills: ["C++", "DSA", "STL", "Problem Solving"],
    overview:
      "A DSA-first C++ internship focused on writing efficient, memory-safe code and cracking technical interviews.",
    learn: [
      "Modern C++ syntax and memory model",
      "Pointers, references and RAII",
      "STL containers and algorithms",
      "Core data structures and algorithms",
      "Competitive problem solving patterns",
    ],
    tools: ["C++17", "g++", "CMake", "VS Code", "LeetCode"],
    projects: ["Bank record system", "Pathfinding visualiser", "Mini text editor"],
    ...base,
  },
  {
    slug: "android-development",
    name: "Android Development",
    category: "Programming",
    icon: Smartphone,
    short: "Ship real Android apps with Kotlin, Jetpack Compose and Firebase.",
    duration: "4 weeks",
    weeks: 4,
    level: "Intermediate",
    mode: "Online",
    certificate: true,
    company: "BlueFinTech Mobile",
    stipend: "₹7,000 / month",
    location: "Remote",
    openings: 18,
    deadline: "05 Oct 2026",
    skills: ["Kotlin", "Jetpack Compose", "Firebase", "REST"],
    overview:
      "Design, build and publish Android apps. You'll work through UI, state, networking and storage, and release a play-store-ready build.",
    learn: [
      "Kotlin essentials and coroutines",
      "Jetpack Compose UI and navigation",
      "State management and architecture (MVVM)",
      "Networking with Retrofit",
      "Firebase auth and Firestore",
    ],
    tools: ["Android Studio", "Kotlin", "Compose", "Retrofit", "Firebase"],
    projects: ["Habit tracker app", "News reader", "Campus events app"],
    ...base,
  },
  {
    slug: "web-development",
    name: "Web Development",
    category: "Web Development",
    icon: Globe,
    short: "Full-stack web skills: HTML, CSS, JavaScript, React and Node.",
    duration: "4 weeks",
    weeks: 4,
    level: "Beginner",
    mode: "Online",
    certificate: true,
    featured: true,
    company: "BlueFinTech Studio",
    stipend: "₹8,000 / month",
    location: "Remote / Bengaluru",
    openings: 35,
    deadline: "15 Oct 2026",
    skills: ["React", "Node.js", "MongoDB", "REST APIs"],
    overview:
      "An end-to-end web internship: markup and styling foundations, interactive React front-ends, and Node APIs with a database, deployed live.",
    learn: [
      "Semantic HTML5 and responsive CSS",
      "Modern JavaScript and DOM APIs",
      "React components, hooks and routing",
      "Node/Express REST APIs and authentication",
      "Deployment and Git workflows",
    ],
    tools: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Git"],
    projects: ["Portfolio site", "E-commerce storefront", "Full-stack task manager"],
    ...base,
  },
  {
    slug: "frontend-development",
    name: "Front-End Development",
    category: "Web Development",
    icon: LayoutTemplate,
    short: "Craft pixel-perfect, accessible interfaces with React and Tailwind.",
    duration: "4 weeks",
    weeks: 4,
    level: "Beginner",
    mode: "Online",
    certificate: true,
    company: "BlueFinTech Studio",
    stipend: "₹5,000 / month",
    location: "Remote",
    openings: 28,
    deadline: "02 Oct 2026",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    overview:
      "Focus purely on the interface layer: layout systems, responsive design, accessibility and component architecture.",
    learn: [
      "Flexbox and CSS Grid layout systems",
      "Responsive and mobile-first design",
      "Accessibility and semantic markup",
      "Reusable React components",
      "Animations and micro-interactions",
    ],
    tools: ["React", "Tailwind CSS", "Figma", "Vite", "Git"],
    projects: ["Landing page clone", "Dashboard UI", "Component library"],
    ...base,
  },
  {
    slug: "data-analytics",
    name: "Data Analytics",
    category: "Data & AI",
    icon: BarChart3,
    short: "Turn raw data into decisions with Excel, SQL and Python.",
    duration: "4 weeks",
    weeks: 4,
    level: "Beginner",
    mode: "Online",
    certificate: true,
    featured: true,
    company: "BlueFinTech Insights",
    stipend: "₹6,000 / month",
    location: "Remote",
    openings: 32,
    deadline: "08 Oct 2026",
    skills: ["SQL", "Excel", "Pandas", "Visualisation"],
    overview:
      "Learn the full analytics workflow: collect, clean, analyse and present. Every week ends with a dataset you actually report on.",
    learn: [
      "Data cleaning and preparation",
      "SQL querying and joins",
      "Exploratory analysis with Pandas",
      "Statistics for business decisions",
      "Dashboarding and storytelling",
    ],
    tools: ["Excel", "MySQL", "Python", "Pandas", "Matplotlib", "Power BI"],
    projects: ["Sales performance report", "Customer churn analysis", "KPI dashboard"],
    ...base,
  },
  {
    slug: "machine-learning",
    name: "Machine Learning",
    category: "Data & AI",
    icon: Brain,
    short: "Build, evaluate and deploy real ML models end to end.",
    duration: "4 weeks",
    weeks: 4,
    level: "Advanced",
    mode: "Online",
    certificate: true,
    featured: true,
    company: "BlueFinTech AI",
    stipend: "₹10,000 / month",
    location: "Remote / Pune",
    openings: 15,
    deadline: "20 Oct 2026",
    skills: ["Python", "scikit-learn", "TensorFlow", "Model Deployment"],
    overview:
      "A rigorous ML internship covering supervised and unsupervised learning, model evaluation, and shipping a model behind an API.",
    learn: [
      "Feature engineering and preprocessing",
      "Regression, classification and clustering",
      "Model evaluation and tuning",
      "Intro to neural networks",
      "Deploying models as services",
    ],
    tools: ["Python", "scikit-learn", "TensorFlow", "Jupyter", "FastAPI"],
    projects: ["House price predictor", "Sentiment classifier", "Recommendation engine"],
    ...base,
  },
  {
    slug: "power-bi",
    name: "Power BI",
    category: "Data & AI",
    icon: PieChart,
    short: "Design executive dashboards and data models with DAX.",
    duration: "4 weeks",
    weeks: 4,
    level: "Beginner",
    mode: "Online",
    certificate: true,
    company: "BlueFinTech Insights",
    stipend: "Performance based",
    location: "Remote",
    openings: 22,
    deadline: "25 Sep 2026",
    skills: ["Power BI", "DAX", "Power Query", "Data Modelling"],
    overview:
      "Become dashboard-fluent: connect sources, model relationships, write DAX and publish reports stakeholders actually use.",
    learn: [
      "Connecting and transforming data in Power Query",
      "Star-schema data modelling",
      "DAX measures and calculated columns",
      "Interactive visuals and bookmarks",
      "Publishing and sharing reports",
    ],
    tools: ["Power BI Desktop", "DAX", "Power Query", "Excel"],
    projects: ["Retail sales dashboard", "HR attrition report", "Finance KPI board"],
    ...base,
  },
  {
    slug: "data-science",
    name: "Data Science",
    category: "Data & AI",
    icon: Database,
    short: "Combine statistics, Python and ML to solve business problems.",
    duration: "4 weeks",
    weeks: 4,
    level: "Intermediate",
    mode: "Online",
    certificate: true,
    company: "BlueFinTech AI",
    stipend: "₹9,000 / month",
    location: "Remote / Pune",
    openings: 20,
    deadline: "18 Oct 2026",
    skills: ["Python", "Statistics", "SQL", "ML"],
    overview:
      "A broad data science track: from hypothesis and experiment design to modelling and communicating results to non-technical stakeholders.",
    learn: [
      "Statistics and probability essentials",
      "Data wrangling with Pandas and NumPy",
      "Visualisation and EDA",
      "Predictive modelling",
      "Communicating insights",
    ],
    tools: ["Python", "NumPy", "Pandas", "Seaborn", "scikit-learn", "SQL"],
    projects: ["A/B test analysis", "Credit risk model", "Market basket analysis"],
    ...base,
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Designing",
    category: "Design",
    icon: PenTool,
    short: "Research, wireframe and prototype products people love to use.",
    duration: "4 weeks",
    weeks: 4,
    level: "Beginner",
    mode: "Online",
    certificate: true,
    featured: true,
    company: "BlueFinTech Studio",
    stipend: "₹5,000 / month",
    location: "Remote",
    openings: 24,
    deadline: "10 Oct 2026",
    skills: ["Figma", "Wireframing", "Prototyping", "User Research"],
    overview:
      "A design internship built around a real product brief: research, information architecture, high-fidelity UI and a clickable prototype.",
    learn: [
      "User research and personas",
      "Wireframing and information architecture",
      "Visual design, colour and typography",
      "Design systems and components",
      "Prototyping and usability testing",
    ],
    tools: ["Figma", "FigJam", "Maze", "Adobe XD"],
    projects: ["Mobile banking app redesign", "SaaS dashboard", "Design system kit"],
    ...base,
  },
  {
    slug: "human-resources",
    name: "Human Resources (HR)",
    category: "HR",
    icon: Users,
    short: "Learn recruitment, onboarding and people operations hands-on.",
    duration: "4 weeks",
    weeks: 4,
    level: "Beginner",
    mode: "Online",
    certificate: true,
    company: "BlueFinTech People",
    stipend: "Performance based",
    location: "Remote",
    openings: 20,
    deadline: "22 Sep 2026",
    skills: ["Recruitment", "Onboarding", "HRIS", "Communication"],
    overview:
      "Work alongside the people team on live hiring cycles: sourcing, screening, interview coordination and onboarding documentation.",
    learn: [
      "End-to-end recruitment lifecycle",
      "Resume screening and sourcing",
      "Interview coordination and evaluation",
      "Onboarding and employee engagement",
      "HR analytics basics",
    ],
    tools: ["LinkedIn Recruiter", "Naukri", "Google Workspace", "Excel", "HRIS"],
    projects: ["Hiring funnel report", "Onboarding handbook", "Employee engagement survey"],
    ...base,
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    category: "Marketing",
    icon: Megaphone,
    short: "Run real campaigns across SEO, social, ads and analytics.",
    duration: "4 weeks",
    weeks: 4,
    level: "Beginner",
    mode: "Online",
    certificate: true,
    company: "BlueFinTech Growth",
    stipend: "₹5,000 / month",
    location: "Remote",
    openings: 26,
    deadline: "12 Oct 2026",
    skills: ["SEO", "Google Ads", "Social Media", "Analytics"],
    overview:
      "A campaign-driven marketing internship. You plan, launch and optimise real campaigns with a live budget simulation and report on ROI.",
    learn: [
      "SEO fundamentals and content strategy",
      "Paid ads on Google and Meta",
      "Social media planning and creatives",
      "Email marketing and funnels",
      "Analytics and conversion tracking",
    ],
    tools: ["Google Analytics", "Google Ads", "Meta Ads", "Canva", "Mailchimp", "SEMrush"],
    projects: ["SEO audit report", "Paid campaign plan", "30-day social calendar"],
    ...base,
  },
  {
    slug: "cyber-security",
    name: "Cyber Security",
    category: "Cybersecurity",
    icon: ShieldCheck,
    short: "Learn ethical hacking, network defence and secure coding.",
    duration: "4 weeks",
    weeks: 4,
    level: "Intermediate",
    mode: "Online",
    certificate: true,
    featured: true,
    company: "BlueFinTech SecOps",
    stipend: "₹8,000 / month",
    location: "Remote / Chennai",
    openings: 16,
    deadline: "16 Oct 2026",
    skills: ["Networking", "Linux", "Ethical Hacking", "OWASP"],
    overview:
      "A hands-on security internship in a safe lab environment: reconnaissance, vulnerability assessment, and writing professional findings reports.",
    learn: [
      "Networking and Linux essentials",
      "Reconnaissance and scanning",
      "Web vulnerabilities (OWASP Top 10)",
      "Secure coding practices",
      "Incident response and reporting",
    ],
    tools: ["Kali Linux", "Nmap", "Burp Suite", "Wireshark", "Metasploit"],
    projects: ["Vulnerability assessment report", "Secure login system", "Phishing simulation"],
    ...base,
  },
];

export const getProgram = (slug: string) => PROGRAMS.find((p) => p.slug === slug);

export const STATS = [
  { value: "1000+", label: "Students Trained" },
  { value: "25+", label: "Internship Programs" },
  { value: "50+", label: "Industry Projects" },
  { value: "95%", label: "Student Satisfaction" },
];

export const WHY_US = [
  { title: "Real-World Projects", desc: "Every program ships portfolio projects modelled on real client briefs." },
  { title: "Industry-Relevant Skills", desc: "Curriculum reviewed each quarter with hiring managers." },
  { title: "Expert Mentorship", desc: "Weekly 1:1 and group reviews with working professionals." },
  { title: "Internship Certificate", desc: "Verifiable certificate with a unique ID on completion." },
  { title: "Resume Building", desc: "Guided resume, portfolio and LinkedIn optimisation." },
  { title: "Flexible Learning", desc: "Self-paced modules plus live sessions that fit college schedules." },
  { title: "Career Guidance", desc: "Mock interviews, aptitude prep and personalised roadmaps." },
  { title: "Placement Support", desc: "Referrals to our hiring partner network for top performers." },
];

export const STEPS = [
  { no: "01", title: "Choose a Program", desc: "Browse internships and courses that match your goals." },
  { no: "02", title: "Submit Application", desc: "Fill out a simple 5-step application form." },
  { no: "03", title: "Start Learning", desc: "Get access to training, mentors and live projects." },
  { no: "04", title: "Complete & Get Certified", desc: "Finish your capstone and receive your certificate." },
];

export const TESTIMONIALS = [
  {
    name: "Ananya Sharma",
    course: "Data Analytics",
    college: "VIT Vellore",
    rating: 5,
    quote:
      "The weekly datasets felt like actual work, not homework. My dashboard project got me shortlisted in two interviews.",
  },
  {
    name: "Rohit Menon",
    course: "Web Development",
    college: "NIT Calicut",
    rating: 5,
    quote:
      "I came in knowing only HTML. Twelve weeks later I deployed a full-stack app and finally understood how the pieces fit.",
  },
  {
    name: "Fatima Khan",
    course: "UI/UX Designing",
    college: "Jamia Millia Islamia",
    rating: 5,
    quote:
      "The mentor reviews were brutally honest in the best way. My Figma portfolio is unrecognisable from where I started.",
  },
  {
    name: "Karthik Reddy",
    course: "Cyber Security",
    college: "Anna University",
    rating: 4,
    quote:
      "Working in a real lab environment made concepts click. The vulnerability report is now the first thing on my resume.",
  },
  {
    name: "Sneha Patil",
    course: "Machine Learning",
    college: "COEP Pune",
    rating: 5,
    quote:
      "Deploying a model behind an API was the missing piece for me. Interviewers ask about that project every single time.",
  },
  {
    name: "Aditya Verma",
    course: "Digital Marketing",
    college: "Delhi University",
    rating: 5,
    quote:
      "Running a live campaign with a real budget taught me more than a year of theory. Landed a growth intern role after.",
  },
];

export const FAQS = [
  {
    q: "Who can apply?",
    a: "Any student, fresher or career-switcher can apply. Most of our programs are open to all streams and require only basic computer literacy.",
  },
  {
    q: "Are internships available for beginners?",
    a: "Yes. Most programs are marked Beginner and start from fundamentals. Intermediate and Advanced tracks are clearly labelled on each card.",
  },
  {
    q: "Are the internships online?",
    a: "All programs run completely online.",
  },
  {
    q: "Do I receive a certificate?",
    a: "Yes. On successful completion you receive a verifiable internship certificate with a unique ID, plus a letter of recommendation for top performers.",
  },
  {
    q: "Is there a selection process?",
    a: "There is a short screening: application review, a basic aptitude/skill check and a brief mentor call for some tracks.",
  },
  {
    q: "How long are the internships?",
    a: "All programs run for 4 weeks, requiring roughly 8-10 hours per week.",
  },
  {
    q: "Can I apply for multiple programs?",
    a: "You can apply to as many as you like, but we recommend enrolling in one at a time so you can complete the projects properly.",
  },
  {
    q: "Do I need prior experience?",
    a: "No prior professional experience is needed for beginner tracks. Advanced tracks assume some coding or domain familiarity.",
  },
];