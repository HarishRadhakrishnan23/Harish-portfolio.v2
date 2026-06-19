import type { Role } from "./roles";

export type SkillGroup = { category: string; items: string[]; roles: Role[] };

export const SKILLS: SkillGroup[] = [
  {
    category: "Agentic & AI systems",
    items: ["LLM Integration", "Agentic AI", "Prompt Engineering", "RAG", "Natural-Language Interfaces"],
    roles: ["agentic"],
  },
  {
    category: "NLP & speech",
    items: ["Hugging Face Transformers", "RoBERTa", "OpenAI Whisper", "NLP"],
    roles: ["agentic", "aiml", "mldl", "data"],
  },
  {
    category: "ML & deep learning",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "YOLOv8", "CNN", "Edge AI (Jetson Nano)"],
    roles: ["aiml", "mldl", "data"],
  },
  {
    category: "Optimization",
    items: ["OR-Tools CP-SAT", "Constraint Programming", "Predictive Classification"],
    roles: ["agentic", "aiml", "mldl", "data"],
  },
  {
    category: "Backend & cloud-native",
    items: ["FastAPI", "REST APIs", "Microservices", "Docker", "CI/CD", "WebSockets"],
    roles: ["agentic", "aiml", "cloud"],
  },
  {
    category: "Cloud",
    items: ["AWS", "Azure", "GCP"],
    roles: ["agentic", "aiml", "cloud", "data", "mldl"],
  },
  {
    category: "Data & big data",
    items: ["PySpark", "ETL/ELT Pipelines", "Data Warehousing", "MySQL", "MongoDB", "Oracle", "NoSQL"],
    roles: ["cloud", "data"],
  },
  {
    category: "Stats & analysis",
    items: ["EDA", "Feature Engineering", "Statistical Analysis", "Predictive Modeling", "Data Visualization"],
    roles: ["data"],
  },
  {
    category: "Languages",
    items: ["Python", "SQL", "Java", "Scala", "PySpark"],
    roles: ["agentic", "aiml", "cloud", "data", "mldl"],
  },
];

export type Experience = {
  company: string;
  role: string;
  duration: string;
  points: string[];
  roles: Role[];
};

export const EXPERIENCE: Experience[] = [
  {
    company: "Emerson Process Management",
    role: "AI Automation Intern",
    duration: "Jan 2026 – Present",
    points: [
      "Engineered an AI-driven production scheduling agent (CP-SAT, OR-Tools) on live Oracle data, autonomously planning 1,000+ WIP orders across multi-shift workflows with a real-time Safe / At-Risk / Breach risk classifier, served via FastAPI microservices deployed 24/7 on Windows Server.",
      "Integrated LLM APIs into the platform to power a natural-language Q&A layer, generating plain-language explanations of scheduling decisions and breach-risk drivers for non-technical operators.",
      "Automated Saleable Code and A-Class BOM generation across 3 linked databases (Excel-VBA), eliminating codification errors and cutting generation time by ~60%.",
    ],
    roles: ["agentic", "aiml", "cloud", "data", "mldl"],
  },
  {
    company: "Virran Tech Solutions Pvt Ltd",
    role: "Software & Data Integration Engineer",
    duration: "Mar 2025 – Jul 2025",
    points: [
      "Automated SQL-based data integration pipelines across enterprise ERP modules, cutting manual workload by 40% with version-controlled Linux deployments.",
      "Standardized release workflows that drove end-user adoption to 85% across 50+ stakeholders.",
    ],
    roles: ["cloud", "data"],
  },
  {
    company: "Nirainener AI Inno Pvt Ltd",
    role: "Software Engineer Intern",
    duration: "Nov 2024 – Jan 2025",
    points: [
      "Automated asset-data synchronization for 1,000+ valves via Emerson AMS integration, achieving 99% data accuracy across industrial monitoring systems.",
      "Tuned database environments for +35% query performance and shipped a CRUD interface lifting field-operator productivity by 45%.",
    ],
    roles: ["aiml", "cloud", "data", "mldl"],
  },
];

export type Education = { title: string; school: string; meta: string; note?: string };

export const EDUCATION: Education[] = [
  {
    title: "B.Tech, Computer Science (IT specialization)",
    school: "SRM Institute of Science and Technology, KTR",
    meta: "Sept 2022 – May 2026",
    note: "CGPA 8.45 / 10",
  },
  {
    title: "Higher Secondary Certificate (12th Grade), CBSE",
    school: "Srimathi Sundaravalli Memorial School",
    meta: "June 2021 – May 2022",
    note: "85.25%",
  },
  {
    title: "Secondary School Certificate (10th Grade), CBSE",
    school: "Srimathi Sundaravalli Memorial School",
    meta: "June 2019 – May 2020",
    note: "91.00%",
  },
];

export type Cert = { title: string; meta: string };

export const CERTS: Cert[] = [
  { title: "AWS Machine Learning Associate", meta: "June 2026 – Valid" },
  { title: "AWS Certified Cloud Practitioner", meta: "Apr 2025 – Apr 2028" },
  { title: "Oracle Cloud Infrastructure Data Foundations Associate", meta: "Oct 2024 – Valid" },
];

export const PUBLICATIONS = [
  {
    title: "Sentiment Analysis on Amazon Food Reviews",
    venue: "IEEE ETIS-2024, Greater Noida",
    date: "Dec 2024",
    link: "https://ieeexplore.ieee.org/document/10961795",
    authors: "Prajasree G, Harish R, Abinaya Vina, Sabareeswaravaasan RS",
  },
];

export const RESUMES: Record<Role, string> = {
  agentic: "/resumes/harish-agentic.pdf",
  aiml: "/resumes/harish-aiml.pdf",
  cloud: "/resumes/harish-cloud.pdf",
  data: "/resumes/harish-data.pdf",
  mldl: "/resumes/harish-mldl.pdf",
  everything: "/resumes/harish-aiml.pdf",
};

export const CONTACT = {
  email: "harishradhakrishnan2304@gmail.com",
  phone: "+91 9884136110",
  location: "Chennai, India",
  website: "https://harish-portfolio-v2.vercel.app/",
  github: "https://github.com/HarishRadhakrishnan23",
  linkedin: "https://www.linkedin.com/in/harish-radhakrishnan-207523255/",
};

export const PHOTO = "/profile/harish.png";
