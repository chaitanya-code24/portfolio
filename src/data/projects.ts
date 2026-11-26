export interface Project {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  github: string;
  technologies: string[];
  year: string;
}

const gh = (repo: string) => `https://github.com/chaitanya-code24/${repo}`;

export const projects: Project[] = [
  {
    id: "chatdock",
    title: "ChatDock",
    category: "RAG · Full-stack",
    shortDescription: "Document-aware AI chatbot platform with hybrid search.",
    description:
      "A full-stack platform for creating document-trained chatbots — with auth, multi-bot workspaces, persistent chat threads with conversation memory, analytics, and an embeddable widget and API.",
    highlights: [
      "Ingestion for PDF, DOCX, TXT and MD with section-preserving chunking and Qdrant embeddings.",
      "Hybrid RAG: heading-first lookup, BM25 + vector search, model-assisted reranking and section-level context assembly.",
      "FastAPI backend with PostgreSQL persistence, Redis caching and rate limiting, shipped with Docker.",
    ],
    github: gh("ChatDock"),
    technologies: ["Python", "FastAPI", "Next.js", "PostgreSQL", "Redis", "Qdrant", "Docker"],
    year: "2026",
  },
  {
    id: "ppe-fall-detection",
    title: "PPE & Fall Detection",
    category: "Computer Vision · Real-time",
    shortDescription: "Real-time safety monitoring with YOLO on GPU.",
    description:
      "A computer vision platform that detects PPE compliance and worker falls in uploaded videos and live camera feeds, running YOLO (Ultralytics) models on a CUDA GPU.",
    highlights: [
      "WebSocket inference pipeline — the browser sends sampled JPEG frames every 200 ms; the backend returns only detection metadata for canvas overlays.",
      "Per-camera inference workers with multi-frame event confirmation and cooldowns to cut false alerts.",
      "Fall alerts via Twilio SMS / SMTP email, JWT auth, detection history and a health dashboard (throughput, latency, dropped frames).",
    ],
    github: gh("Safety-Detection-System"),
    technologies: ["Python", "FastAPI", "YOLO", "PyTorch / CUDA", "WebSockets", "Next.js", "Twilio"],
    year: "2026",
  },
  {
    id: "orka-ai",
    title: "Orka AI",
    category: "Agentic AI · Framework",
    shortDescription: "Lightweight LangGraph framework for tool-driven agents.",
    description:
      "An action-oriented agent framework in Python, focused on deterministic execution, structured workflows and real tool integration instead of thin LLM wrappers.",
    highlights: [
      "Built on LangGraph for predictable, step-by-step agent execution.",
      "Multi-LLM: OpenAI, Claude, Gemini and Groq behind one interface.",
      "Connectors for Gmail, Google Sheets, Notion, HubSpot and Slack.",
    ],
    github: gh("Orka-AI"),
    technologies: ["Python", "LangGraph", "Tool calling", "Multi-LLM"],
    year: "2026",
  },
  {
    id: "nl-to-sql",
    title: "Natural Language → SQL",
    category: "LLM · Analytics",
    shortDescription: "Ask your database questions in plain English.",
    description:
      "A clinic analytics assistant: users ask a question in plain English, the backend turns it into SQL, runs it, and returns rows, a short summary and a Plotly chart.",
    highlights: [
      "Text-to-SQL with Vanna 2.0 and Google Gemini behind a FastAPI /chat endpoint.",
      "Persisted memory layer of known-good question–SQL pairs that survives restarts.",
      "Benchmarked against 20 validation questions.",
    ],
    github: gh("AI-Powered-Natural-Language-to-SQL-System"),
    technologies: ["Python", "FastAPI", "Vanna 2.0", "Gemini", "SQLite", "Plotly"],
    year: "2026",
  },
  {
    id: "blinqtrack",
    title: "BlinqTrack AI",
    category: "RAG · Fintech",
    shortDescription: "Chat with your spending — AI expense tracker.",
    description:
      "An AI expense tracker where you can chat with your own spending history via RAG, with LLM-powered automatic categorisation of every transaction.",
    highlights: [
      "Retrieval over personal expenses with Pinecone and Llama 3 on Groq.",
      "Automatic LLM categorisation of transactions.",
      "FastAPI + Next.js with MongoDB and Firebase Auth.",
    ],
    github: gh("BlinqTrack_AI-Expense-Tracker"),
    technologies: ["FastAPI", "Next.js", "MongoDB", "Pinecone", "Llama 3", "Groq"],
    year: "2025",
  },
  {
    id: "elderease",
    title: "ElderEase",
    category: "LLM · Health",
    shortDescription: "AI nutrition assistant for elderly users.",
    description:
      "Backend and mobile app for elder-focused diet guidance: weekly meal plans, medical-report analysis and a chatbot for diet and medication questions.",
    highlights: [
      "Weekly meal-plan generation based on age, conditions and preferences.",
      "Medical-report analysis with OCR + RAG.",
      "React Native (Expo) client with Firebase Auth and MongoDB.",
    ],
    github: gh("ElderEase-Backend"),
    technologies: ["Node.js", "TypeScript", "Express", "MongoDB", "OCR", "RAG", "React Native"],
    year: "2025",
  },
];

export const moreWork = [
  { title: "Pneumonia Detection (CNN)", tag: "Deep learning", href: gh("Pneumonia-Detection-Using-CNN-") },
  { title: "Crypto Sentiment × Trader Analysis", tag: "Data analysis", href: gh("crypto-sentiment-trader-analysis") },
  { title: "Fortune Global 500 Insights", tag: "Data analysis", href: gh("Fortune-Global-500-Efficiency-Financial-Insights") },
  { title: "Geely Auto Fuel-Type Analysis", tag: "Data analysis", href: gh("Fuel-Type-Analysis-for-Geely-Auto-US-Market-") },
  { title: "Machine Learning Code", tag: "ML examples", href: gh("machine_learning_code") },
];
