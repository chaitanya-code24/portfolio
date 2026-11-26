export const links = {
  github: "https://github.com/chaitanya-code24",
  linkedin: "https://www.linkedin.com/in/chaitanya-lokhande-911343221/",
  email: "chaitanyalokhande000@gmail.com",
  resume: "/Chaitanya_Lokhande_Resume.pdf",
};

export const experience = [
  {
    role: "Generative AI Engineer (Intern)",
    company: "Cevanos",
    period: "Aug 2026 — Present",
    meta: "Remote · Pune, India",
    summary:
      "Building Cevanos, an AI platform for reliable, governed, production-ready AI agents for real-world business operations.",
    points: [
      "Agentic AI — AI agents, multi-agent workflows, tool calling, orchestration and autonomous task execution.",
      "RAG systems — document intelligence, embeddings, vector and hybrid retrieval, and context-aware responses.",
      "AI governance & security — policy enforcement, access controls, guardrails, observability and controlled AI execution.",
      "LLM integration — multiple LLM providers, model configuration and dynamic model selection; channels and integrations that connect agents to business workflows.",
      "Backend & observability — scalable Python / FastAPI services with async processing, plus LLM tracing and performance monitoring with Langfuse.",
    ],
  },
  {
    role: "Jr. Data Scientist (Intern)",
    company: "Cogninest.AI",
    period: "May 2026 — Present",
    meta: "Internship",
    summary:
      "Building multi-tenant retrieval infrastructure for an Agent Builder Platform.",
    points: [
      "Architected a GraphRAG pipeline for a multi-tenant Agent Builder Platform, storing the knowledge graph in each tenant's PostgreSQL database behind a pluggable BaseGraphStore interface.",
      "Built configurable AI agents with interchangeable vector databases (Qdrant, Pinecone, ChromaDB) and embedding providers, including self-hosted models (Ollama, BGE-M3, Qwen), with physical database-per-tenant isolation.",
      "Developed asynchronous RAG pipelines with Celery + Redis covering ingestion, chunking, embedding, retrieval and reranking.",
      "Working on Model Context Protocol (MCP) integrations and AI agent governance & policy controls.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "SQL", "JavaScript"] },
  {
    group: "GenAI & Retrieval",
    items: ["RAG", "GraphRAG", "Hybrid search (BM25 + vector)", "Reranking", "Embeddings", "Ollama", "BGE-M3", "Qwen"],
  },
  {
    group: "Agentic AI",
    items: ["AI agents", "Multi-agent workflows", "MCP", "Agent governance", "Guardrails", "Langfuse", "LangChain", "LangGraph", "LlamaIndex", "CrewAI", "AutoGen"],
  },
  {
    group: "ML & Computer Vision",
    items: ["PyTorch", "Scikit-learn", "Transformers", "NLP", "YOLO", "CUDA", "NumPy", "Pandas"],
  },
  { group: "Backend & APIs", items: ["FastAPI", "Next.js", "REST", "WebSockets", "JWT auth", "Celery"] },
  {
    group: "Databases",
    items: ["PostgreSQL", "SQLAlchemy", "MongoDB", "Redis", "Qdrant", "Pinecone", "ChromaDB"],
  },
  { group: "Cloud & DevOps", items: ["Git", "Docker", "AWS (EC2, S3)", "Render", "Railway", "Vercel"] },
];

export const education = [
  { title: "Data Science & AI", place: "Innomatics Research Labs", period: "2025 — 2026" },
  { title: "B.E. Computer Science", place: "Sipna College of Engineering, Amravati", period: "2022 — 2025" },
  { title: "Diploma, Computer Engineering", place: "Government Polytechnic, Khamgaon", period: "2019 — 2022" },
];
