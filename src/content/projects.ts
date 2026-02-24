export interface ProjectItem {
  title: string;
  description: string;
  tech: string[];
}

export const projects: ProjectItem[] = [
  {
    title: "Multi-Tenant SaaS Platform",
    description:
      "Developed backend using Django, FastAPI, SQLAlchemy, and PostgreSQL. Built React + TypeScript frontend with Redux state management. Designed typed API contracts and OpenAPI documentation. Implemented containerized environments with Docker Compose. Improved deployment reliability using CI/CD automation.",
    tech: ["Django", "FastAPI", "React", "TypeScript", "Redux", "PostgreSQL", "Docker", "CI/CD"],
  },
  {
    title: "CRM & Messaging Platform",
    description:
      "Built REST APIs and backend services. Integrated authentication, billing, and subscription workflows. Developed responsive UI with Material UI. Optimized database queries and API performance. Improved logging and monitoring.",
    tech: ["REST APIs", "Auth", "Billing", "Material UI", "PostgreSQL"],
  },
  {
    title: "Web-Based Document Management System",
    description:
      "Designed and built a document management system with upload, storage, versioning, and search. Implemented role-based access control and metadata management. Delivered a responsive web UI for browsing, previewing, and organizing documents with a scalable backend.",
    tech: ["React", "Django", "PostgreSQL", "REST APIs", "Auth", "File storage"],
  },
  {
    title: "NLP Entity Recognition & Extraction",
    description:
      "Built a machine learning model for named entity recognition (NER) and extraction using NLP to identify names, emails, addresses, and business entities from documents. Designed entity linking to create and maintain relationships between extracted entities for structured knowledge from unstructured text.",
    tech: ["Python", "NLP", "Machine Learning", "Entity Recognition", "Entity Linking"],
  },
];
