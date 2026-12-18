export type ProjectStatus = "Completed" | "Under development";

export const profile = {
  name: "Deepak A V",
  title: "Python Backend & AI Engineer",
  location: "Bengaluru, India",
  introduction:
    "I build backend applications, RESTful APIs, cloud-based solutions, and AI-powered applications with Python.",
  resumePath: null as string | null,
  contactEmail: "deepakav02@gmail.com",
  socialLinks: {
    github: "https://github.com/deepak18a" as string | null,
    linkedin: "https://www.linkedin.com/in/deepak-a-v-82417724b" as string | null,
  },
};

export const skillGroups = [
  {
    name: "Programming",
    skills: ["Python", "SQL", "Java"],
  },
  {
    name: "Backend",
    skills: ["FastAPI", "Flask", "REST APIs", "SQLAlchemy"],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "MySQL", "Redis", "Database Design", "Query Optimization"],
  },
  {
    name: "AI & Machine Learning",
    skills: [
      "LangChain",
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "Embeddings",
      "Vector Databases",
      "OpenAI API",
      "Hugging Face",
      "Qdrant",
      "LangSmith",
    ],
  },
  {
    name: "Cloud & DevOps",
    skills: ["AWS EC2", "AWS S3", "AWS IAM", "AWS CloudWatch", "Docker", "Git", "GitHub", "CI/CD"],
  },
  {
    name: "Testing",
    skills: ["Pytest", "Unit Testing", "Integration Testing", "API Testing"],
  },
  {
    name: "AI Development Tools",
    skills: ["ChatGPT", "GitHub Copilot", "Cursor"],
  },
];

export const experience = {
  company: "Infosol Technosol",
  title: "Python Backend & AI Engineer",
  duration: "June 2024 – December 2026",
  location: "Bengaluru, India",
  responsibilities: [
    "Developed scalable REST APIs using Python and FastAPI.",
    "Designed PostgreSQL database schemas.",
    "Implemented database operations using SQLAlchemy.",
    "Integrated LLM APIs for medical document processing.",
    "Developed RAG pipelines using LangChain and Qdrant.",
    "Implemented Redis caching.",
    "Integrated AWS S3 for secure document storage.",
    "Containerized applications using Docker.",
    "Supported AWS deployment using EC2, IAM and CloudWatch.",
    "Developed automated tests using Pytest.",
  ],
};

export const projects: {
  title: string;
  status: ProjectStatus;
  description: string;
  technologies: string[];
  features: string[];
  architecture: string;
  githubUrl: string | null;
  demoUrl: string | null;
}[] = [
  {
    title: "AI-Powered Healthcare Claims and Medical Coding Automation Platform",
    status: "Under development",
    description:
      "A platform for healthcare document processing, clinical information extraction, AI-assisted coding validation, and insurance claim review automation.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "LangChain",
      "LLM APIs",
      "RAG",
      "Qdrant",
      "Redis",
      "AWS",
      "Docker",
      "Pytest",
    ],
    features: [
      "Healthcare document upload and processing",
      "Clinical information extraction",
      "AI-assisted medical coding validation",
      "Insurance claim review automation",
      "RAG-based healthcare document retrieval",
      "Secure AWS S3 document storage",
      "Background processing and caching",
      "Automated testing",
    ],
    architecture:
      "Document upload → secure S3 storage → background processing → RAG retrieval with LangChain and Qdrant → coding validation and claim review.",
    githubUrl: null,
    demoUrl: null,
  },
  {
    title: "AI-Powered Enterprise IT Helpdesk Automation System",
    status: "Under development",
    description:
      "An AI-powered support assistant combining enterprise knowledge retrieval, conversational AI, and automated ticket management.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "LangChain",
      "LLMs",
      "RAG",
      "Vector Database",
      "Redis",
      "Docker",
      "React",
    ],
    features: [
      "AI-powered IT support assistant",
      "Knowledge-base document retrieval",
      "Conversational AI",
      "Automated ticket management",
      "Backend API development",
      "RAG workflow integration",
    ],
    architecture:
      "Knowledge-base documents → vector retrieval → conversational support assistant → ticket management through backend APIs.",
    githubUrl: null,
    demoUrl: null,
  },
  {
    title: "Food Delivery Web Application",
    status: "Completed",
    description:
      "A food delivery application with restaurant listings, ordering, REST APIs, database integration, and a payment workflow.",
    technologies: ["Java", "Spring Boot", "MySQL"],
    features: [
      "Restaurant listing",
      "Food ordering",
      "Backend REST APIs",
      "Database integration",
      "Payment workflow",
    ],
    architecture:
      "Client requests → Spring Boot REST APIs → MySQL persistence → ordering and payment workflow.",
    githubUrl: null,
    demoUrl: null,
  },
];

export const education = {
  institution: "GITAM University",
  degree: "B.Tech – Electronics and Communication Engineering",
  graduation: "2024",
  cgpa: "7.24",
};

export type Certification = {
  name: string;
  issuer: string;
  year?: string;
};

export const certifications: Certification[] = [];

export const navigationLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
