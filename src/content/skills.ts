export interface SkillGroup {
  title: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["React", "TypeScript", "Redux Toolkit", "Material UI", "Vite", "Responsive UI"],
  },
  {
    title: "Backend",
    items: ["Python", "Node.js", "Django", "FastAPI", "DRF", "SQLAlchemy", "PostgreSQL", "Pydantic"],
  },
  {
    title: "Testing & Quality",
    items: ["Pytest", "Jest", "React Testing Library", "Ruff", "Pyright"],
  },
  {
    title: "DevOps & Tooling",
    items: ["Docker", "Docker Compose", "GitHub Actions", "Jenkins", "Git", "VS Code"],
  },
  {
    title: "Cloud",
    items: ["AWS", "ECR", "Lambda", "S3", "DynamoDB"],
  },
  {
    title: "System Design",
    items: ["API Design", "Multi-tenant Architecture", "Event-driven Systems", "Data Modeling", "Scalability"],
  },
  {
    title: "AI & Productivity",
    items: ["NLP", "Entity Recognition", "Machine Learning", "GitHub Copilot", "Claude Code", "Agentic Workflows"],
  },
  {
    title: "Collaboration",
    items: ["Jira", "Confluence", "Agile", "Markdown Documentation"],
  },
];
