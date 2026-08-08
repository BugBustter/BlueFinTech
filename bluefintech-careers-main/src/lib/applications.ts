export const STATUSES = [
  "Applied",
  "Under Review",
  "Shortlisted",
  "Interview",
  "Selected",
  "Completed",
] as const;

export type Status = (typeof STATUSES)[number];

export type Application = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  degree: string;
  gradYear: string;
  programSlug: string;
  programName: string;
  level: string;
  resumeName: string;
  linkedin: string;
  github: string;
  intro: string;
  status: Status;
  progress: number;
  appliedAt: string;
};

const KEY = "bluefintech.applications";
const listeners = new Set<() => void>();

const SEED: Application[] = [
  {
    id: "BFT-2041",
    fullName: "Ananya Sharma",
    email: "ananya.sharma@example.com",
    phone: "+91 98765 43210",
    college: "VIT Vellore",
    degree: "B.Tech CSE",
    gradYear: "2027",
    programSlug: "data-analytics",
    programName: "Data Analytics",
    level: "Beginner",
    resumeName: "ananya-sharma-resume.pdf",
    linkedin: "https://linkedin.com/in/ananyasharma",
    github: "https://github.com/ananyas",
    intro: "Final-year CSE student passionate about analytics and dashboards.",
    status: "Shortlisted",
    progress: 45,
    appliedAt: "2026-07-14",
  },
  {
    id: "BFT-2042",
    fullName: "Rohit Menon",
    email: "rohit.menon@example.com",
    phone: "+91 90123 55678",
    college: "NIT Calicut",
    degree: "B.Tech IT",
    gradYear: "2026",
    programSlug: "web-development",
    programName: "Web Development",
    level: "Intermediate",
    resumeName: "rohit-menon-cv.pdf",
    linkedin: "https://linkedin.com/in/rohitmenon",
    github: "https://github.com/rohitm",
    intro: "Front-end enthusiast looking to go full-stack.",
    status: "Selected",
    progress: 70,
    appliedAt: "2026-07-02",
  },
  {
    id: "BFT-2043",
    fullName: "Fatima Khan",
    email: "fatima.khan@example.com",
    phone: "+91 88990 12345",
    college: "Jamia Millia Islamia",
    degree: "B.Des",
    gradYear: "2026",
    programSlug: "ui-ux-design",
    programName: "UI/UX Designing",
    level: "Beginner",
    resumeName: "fatima-khan-portfolio.pdf",
    linkedin: "https://linkedin.com/in/fatimakhan",
    github: "",
    intro: "Design student focused on accessible product interfaces.",
    status: "Completed",
    progress: 100,
    appliedAt: "2026-05-21",
  },
  {
    id: "BFT-2044",
    fullName: "Karthik Reddy",
    email: "karthik.reddy@example.com",
    phone: "+91 77665 44332",
    college: "Anna University",
    degree: "B.E. CSE",
    gradYear: "2027",
    programSlug: "cyber-security",
    programName: "Cyber Security",
    level: "Intermediate",
    resumeName: "karthik-reddy.pdf",
    linkedin: "",
    github: "https://github.com/kreddy",
    intro: "Interested in offensive security and CTFs.",
    status: "Under Review",
    progress: 20,
    appliedAt: "2026-08-01",
  },
  {
    id: "BFT-2045",
    fullName: "Sneha Patil",
    email: "sneha.patil@example.com",
    phone: "+91 96325 87410",
    college: "COEP Pune",
    degree: "M.Tech Data Science",
    gradYear: "2026",
    programSlug: "machine-learning",
    programName: "Machine Learning",
    level: "Advanced",
    resumeName: "sneha-patil-resume.pdf",
    linkedin: "https://linkedin.com/in/snehapatil",
    github: "https://github.com/snehap",
    intro: "Researching applied ML for finance use cases.",
    status: "Interview",
    progress: 55,
    appliedAt: "2026-07-28",
  },
];

function read(): Application[] {
  if (typeof window === "undefined") return SEED;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) {
      window.localStorage.setItem(KEY, JSON.stringify(SEED));
      return SEED;
    }
    return JSON.parse(raw) as Application[];
  } catch {
    return SEED;
  }
}

function write(next: Application[]) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  }
  listeners.forEach((l) => l());
}

export const applicationsStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getAll: read,
  add(app: Omit<Application, "id" | "status" | "progress" | "appliedAt">): Application {
    const created: Application = {
      ...app,
      id: `BFT-${Math.floor(3000 + Math.random() * 6999)}`,
      status: "Applied",
      progress: 0,
      appliedAt: new Date().toISOString().slice(0, 10),
    };
    write([created, ...read()]);
    return created;
  },
  setStatus(id: string, status: Status) {
    write(
      read().map((a) =>
        a.id === id
          ? { ...a, status, progress: status === "Completed" ? 100 : Math.max(a.progress, 10) }
          : a,
      ),
    );
  },
  remove(id: string) {
    write(read().filter((a) => a.id !== id));
  },
};

export const STATUS_TONE: Record<Status, string> = {
  Applied: "bg-secondary text-secondary-foreground",
  "Under Review": "bg-amber-100 text-amber-800",
  Shortlisted: "bg-sky-100 text-sky-800",
  Interview: "bg-violet-100 text-violet-800",
  Selected: "bg-emerald-100 text-emerald-800",
  Completed: "bg-primary/10 text-primary",
};