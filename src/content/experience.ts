export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  bullets: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "AIRM Consulting",
    role: "Software Engineer",
    period: "2022 – Present",
    bullets: [
      "Led development of full stack applications using React, TypeScript, Django, and FastAPI.",
      "Refactored React prototypes into modular, production-ready frontend architectures.",
      "Designed and implemented REST APIs using DRF and FastAPI with Pydantic validation.",
      "Integrated PostgreSQL using SQLAlchemy and Django ORM with optimized queries.",
      "Built and deployed serverless and containerized workloads on AWS (Lambda, ECR, S3, DynamoDB).",
      "Implemented Docker and docker-compose environments; used ECR for container registry and CI/CD.",
      "Established automated testing using pytest, Jest, and React Testing Library.",
      "Enforced code quality with Ruff, Pyright, and CI pipelines.",
      "Used GitHub Copilot and Claude Code to accelerate development.",
      "Collaborated with product and design teams to refine UX and requirements.",
    ],
  },
  {
    company: "Digital Evidence International Inc.",
    role: "Software Developer",
    period: "2020 – 2022",
    bullets: [
      "Developed backend services using Python, Node.js, Django, and .NET.",
      "Built React-based dashboards and internal tools.",
      "Designed secure REST APIs with authentication and authorization.",
      "Integrated PostgreSQL and MS SQL using ORM frameworks.",
      "Managed schema migrations and database versioning.",
      "Implemented CI/CD pipelines and automated testing workflows.",
      "Improved system performance and reliability.",
    ],
  },
  {
    company: "Thales / Lambton College",
    role: "Software Engineer",
    period: "2018 – 2020",
    bullets: [
      "Contributed to enterprise systems using Python, Node.js, C#, and web technologies.",
      "Built internal tools using Django and Flask.",
      "Supported API development and data processing pipelines.",
      "Led junior developers and student project teams.",
      "Produced technical documentation using Markdown and Confluence.",
    ],
  },
];
