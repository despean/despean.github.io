export interface SystemDesignHighlight {
  title: string;
  description: string;
  concepts: string[];
}

export const systemDesignHighlights: SystemDesignHighlight[] = [
  {
    title: "Multi-tenant SaaS architecture",
    description:
      "Designed tenant isolation, auth boundaries, and shared infrastructure for a SaaS platform. Defined data partitioning, API scoping, and deployment strategy for secure, scalable multi-tenancy.",
    concepts: ["Tenant isolation", "Auth & RBAC", "Data partitioning", "Shared infra"],
  },
  {
    title: "REST API design & contracts",
    description:
      "Structured REST APIs with versioning, idempotency, and clear resource models. Produced OpenAPI specs and typed contracts (Pydantic) for consistent frontend–backend integration.",
    concepts: ["Versioning", "OpenAPI", "Idempotency", "Typed contracts"],
  },
  {
    title: "Serverless & event-driven flows",
    description:
      "Architected event-driven pipelines using AWS Lambda, S3, and DynamoDB. Used ECR and CI/CD for containerized workloads where serverless wasn’t a fit.",
    concepts: ["Lambda", "S3", "DynamoDB", "Event-driven", "ECR"],
  },
];
