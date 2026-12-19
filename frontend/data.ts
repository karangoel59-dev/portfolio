import type { PortfolioData } from "./types";

// Public portfolio copy matched to the updated master resume (December 2026).
// Keep claims aligned with the resume and the public project records; no private
// hostnames, credentials, or personal data beyond the published resume belong here.
export const portfolioData: PortfolioData = {
  name: "Karan Goel",
  title: "Systems & AI Engineer",
  contact: {
    location: "Pune, India",
    email: "karangoel59@zohomail.in",
    linkedin: "https://linkedin.com/in/kg59",
    github: "https://github.com/karangoel59-dev",
  },
  heroLead: "Building agentic execution runtimes at Chat360.",
  summary:
    "Systems and AI engineer building agentic execution runtimes at Chat360: concurrent tool execution and token-budget context management in a LangGraph supervisor, a production Pinecone-to-Qdrant migration, and the multi-turn RAG runtime behind Club Mahindra’s Maya assistant. Brings the reliability habits of three years on Cleartrip’s GCP/GKE infrastructure (Flipkart Group) to LLM systems: idempotent billing, Langfuse v4 tracing with token-cost telemetry, and model routing. Open to relocation.",
  heroNote: "Master résumé updated December 2026 · Pune, India · Open to relocation",
  glance: {
    nowTitle: "Agentic AI Engineer",
    nowDetail: "Chat360 (Sumanel Technology Ventures) · Mar 2026 – Present",
    focus: "Agentic AI & LLM engineering, retrieval, backend reliability",
    relocation: "Open to relocation",
    stack: "Python · Go · LangGraph · GCP/GKE",
  },
  experience: [
    {
      title: "Agentic AI Engineer",
      company: "Chat360 (Sumanel Technology Ventures)",
      location: "Pune, India",
      dates: "Mar 2026 – Present",
      current: true,
      lead: "Concurrent tool execution, retrieval, routing, billing and observability for agentic runtimes.",
      stack: ["Python", "LangGraph", "Qdrant", "Langfuse", "Django"],
      highlights: [
        "Engineered concurrent multi-tool execution in the LangGraph supervisor runtime using thread pools; implemented dynamic token-budget context sliding windows to prevent context-window overflow.",
        "Migrated the production vector database from Pinecone to Qdrant, building pooled client connections, scroll-based batch deletion, payload indexing, and schema-mapped retrieval pipelines.",
        "Built the multi-turn RAG runtime for Club Mahindra’s Maya assistant, implementing semantic resort retrieval, real-time availability checks, resort-identifier validation, and prompt caching.",
        "Designed idempotent session-close billing reconciliation to prevent credit leakage.",
        "Implemented model routing that sends simpler turns to low-latency models; optimized analytical query paths.",
        "Instrumented LLM observability on Langfuse v4 across async webhooks and LangGraph supervisor graphs, adding distributed trace propagation, environment tagging and token-cost telemetry.",
      ],
    },
    {
      title: "Software Engineer (DevOps / SRE)",
      company: "Cleartrip (Flipkart Group)",
      location: "Bangalore, India",
      dates: "Jun 2021 – Jun 2023",
      lead: "Multi-cluster GCP/GKE platforms, network design and production operations.",
      stack: ["GCP/GKE", "Terraform", "Kubernetes", "Elasticsearch", "Kafka", "Snyk"],
      highlights: [
        "Provisioned and maintained multi-cluster GCP/GKE platforms via modular Terraform; authored the production VPC design enforcing PCI-DSS segregation, egress firewall rules, cross-region DR and centralized monitoring.",
        "Migrated multi-service QA environments to GCP; tuned Elasticsearch sharding, heap allocation and query caching for Flipkart Big Billion Days and airline Tatkal traffic peaks.",
        "Shared production on-call rotations; deployed Debezium change-data-capture (CDC) pipelines for real-time Kafka event streaming, and embedded automated Snyk vulnerability scanning into CI/CD.",
        "Set up Kibana logging across hotel microservices. Rated 4.18/5 for technical complexity and for execution by 11 peers in Flipkart’s 360-degree review.",
      ],
    },
    {
      title: "Software Engineer Intern",
      company: "Cleartrip",
      location: "Bangalore, India",
      dates: "Mar 2020 – May 2021",
      stack: ["Bash", "Kubernetes"],
      highlights: [
        "Automated staging deployment workflows using Bash scripts, resolved ingress DNS/HTTP routing failures across Kubernetes clusters, and maintained staging environments; converted directly to full-time engineering.",
      ],
    },
  ],
  projects: [
    {
      title: "Agent Fleet",
      category: "Flagship · Agentic AI",
      date: "2026",
      subtitle: "fleet-shippable (private)",
      description:
        "A 10-agent fleet and the private Linux-first product tree packaged around it: mailbox handoffs, scheduler, model fallback, shadow-mode routing and guards, exact-hash review gates and fail-closed scanners.",
      techStack: ["Python", "Bash", "Docker Compose", "GitHub Actions", "SQLite"],
      note: "Private product — packaged and built, not published.",
      flagship: true,
      bullets: [
        "Built and operated a 10-agent fleet (K-One orchestrator on a cloud host plus nine named specialists on a workstation) with mailbox-based handoffs, persistent plans and journals, a scheduler with turn caps and dependency checks, and multi-provider model fallback (Claude, OpenAI GPT/Codex, Gemini, DeepSeek, open-weight models).",
        "Added a shadow-mode three-layer task router (local classifier, free-helper tier, main model team; hard rules always stay on the main team) and shadow-mode turn-failure guards that classify empty, quota and fault replies and log would-stop decisions by hash.",
        "Built exact-hash review gates (independent reviewer PASS on a frozen commit, tree or packet hash, orchestrator check of the exact candidate and target, separate approval gate before push or deploy) and fail-closed private-instance, key-pattern and known-value scanners.",
        "Packaged the generic product as a private Linux-first tree (`fleet-shippable`) with a `FLEET_HOME` instance/config split, Docker Compose stack, `fleet init` wizard, read-only web console, SQLite FTS5 memory search, checked backups, CI workflows and a gated multi-arch release workflow with SBOM and vulnerability scanning.",
      ],
    },
    {
      title: "kgmail & kgssh",
      category: "Developer tools",
      date: "2026",
      techStack: ["Go", "MCP", "CLI"],
      badge: "Adopted by other users",
      description:
        "Multi-account CLI email manager with a native Go MCP server for LLM agent integration, plus an interactive SSH launcher CLI; distributed via a custom Homebrew tap.",
      links: [
        {
          label: "kgmail",
          href: "https://github.com/karangoel59-dev/kgmail",
          host: "GitHub",
        },
        {
          label: "kgssh",
          href: "https://github.com/karangoel59-dev/kgssh",
          host: "GitHub",
        },
      ],
    },
    {
      title: "writehere-agents",
      category: "Agent tooling",
      date: "2026",
      techStack: ["Python", "Flask", "LLMs"],
      link: "https://github.com/karangoel59-dev/writehere-agents",
      linkHost: "GitHub",
      status: "Archived",
      description:
        "Async Flask REST API with an LLM planner and executor around the open-source WriteHERE recursive-DAG engine, decomposing prompts into dependent sub-tasks with intermediate context passing.",
    },
    {
      title: "Irrational Agents",
      category: "Team MSc capstone",
      date: "2024–2025",
      techStack: ["JavaScript", "Phaser", "Python", "LangChain"],
      link: "https://github.com/Irrational-Agents/Agents-Sandbox",
      linkHost: "GitHub",
      badge: "Distinction (80)",
      description:
        "Owned the simulation frontend (Phaser/JavaScript) and the socket command API bridging it to the Python/LangChain agent backend; built the agent behaviour, personality and prompt layers.",
    },
    {
      title: "Signature-forgery detection",
      category: "Applied ML",
      date: "2023",
      techStack: ["PyTorch", "Transformers", "ViT"],
      link: "https://huggingface.co/kg59/vit-base-patch16-224-finetuned-cedar",
      linkHost: "Hugging Face",
      description:
        "Fine-tuned a Vision Transformer (ViT-Base) with the Hugging Face Trainer for offline signature-forgery classification; published open model weights and evaluation checkpoints.",
    },
    {
      title: "coindcx-bot",
      category: "Trading automation",
      date: "2026",
      techStack: ["TypeScript", "Bun"],
      link: "https://github.com/karangoel59-dev/coindcx-bot",
      linkHost: "GitHub",
      description:
        "CoinDCX USDT-M futures automation with a target-position engine: diffs desired vs. actual position, confirms exposure and protection before each intent, and includes paper mode, preflight checks and a read-only localhost dashboard.",
    },
    {
      title: "caddy-mcp-gateway",
      category: "Agent tooling",
      date: "2026",
      techStack: ["Caddy", "Python", "MCP"],
      link: "https://github.com/karangoel59-dev/caddy-mcp-gateway",
      linkHost: "GitHub",
      description:
        "Serves several MCP servers behind one HTTPS hostname, with Caddy config and a small Python helper.",
    },
    {
      title: "forward-flow",
      category: "Writing tools",
      date: "2026",
      techStack: ["Rust", "TypeScript"],
      link: "https://github.com/karangoel59-dev/forward-flow",
      linkHost: "GitHub",
      description:
        "An append-only writing app: an editor that only moves forward, plus a viewer for sorting, tagging and linking notes.",
    },
    {
      title: "Early work archive",
      category: "Code archive",
      date: "2018–2020",
      techStack: ["C++", "TypeScript", "Node.js", "React"],
      link: "https://github.com/karangoel59-dev/early-work-archive",
      linkHost: "GitHub",
      status: "Archived",
      description:
        "Recovered student projects: C++ game engines and BFS pathfinding, Node.js/Express and GraphQL APIs, React apps, a Messenger booking bot, and early Docker/Jenkins work.",
    },
  ],
  skills: [
    {
      id: "skill-ai",
      title: "Agentic AI & LLM engineering",
      skills: [
        "LangGraph",
        "LangChain",
        "Model Context Protocol (MCP)",
        "OpenAI & Gemini APIs",
        "RAG",
        "prompt caching",
        "token-budget context management",
        "model routing",
        "LLM-as-judge evaluation (Langfuse)",
      ],
    },
    {
      id: "skill-data",
      title: "Retrieval & data",
      skills: [
        "Qdrant",
        "Pinecone",
        "payload indexing",
        "PostgreSQL",
        "Redis",
        "Elasticsearch",
        "Kafka",
        "Debezium CDC",
      ],
    },
    {
      id: "skill-backend",
      title: "Backend & languages",
      skills: [
        "Python (Django/DRF, Celery, asyncio)",
        "Go",
        "JavaScript/TypeScript",
        "Bash",
        "SQL",
        "REST APIs",
      ],
    },
    {
      id: "skill-cloud",
      title: "Cloud infrastructure & SRE",
      skills: [
        "GCP/GKE",
        "Kubernetes",
        "Terraform",
        "Docker",
        "VPC and network design (PCI-DSS segregation, cross-region DR)",
        "production on-call",
      ],
    },
    {
      id: "skill-obs",
      title: "Observability & delivery",
      skills: [
        "Langfuse v4",
        "ELK/Kibana",
        "New Relic",
        "Jenkins",
        "GitHub Actions",
        "Snyk",
      ],
    },
  ],
  education: [
    {
      dates: "2023 – 2025",
      degree: "Master of Computer Science",
      institution: "University of Wollongong, Australia",
      detail:
        "Majors: Machine Learning & Big Data, Software Engineering. High Distinctions: Programming & Data Structures (93), Web Development (91).",
    },
    {
      dates: "2017 – 2021",
      degree: "Bachelor of Engineering, Computer Science & Engineering",
      institution: "Chitkara University, Himachal Pradesh, India",
      detail:
        "CGPA 9.16/10. Cleartrip internship credited as final-year co-op training.",
    },
  ],
  languages:
    "Hindi (native) · English (full professional proficiency) · Japanese (beginner, studying)",
  contactSection: {
    eyebrow: "Get in touch",
    title: "Have a system to build?",
    body: "I’m open to applied AI, backend and platform engineering opportunities. Pune, India · Open to relocation.",
  },
};
