// Public professional expertise, grounded in existing project case studies and articles.
export type Expertise = { slug: string; label: string; title: string; description: string; intro: string; focus: string; sections: readonly { heading: string; body: string }[]; projects: readonly { slug: string; why: string }[]; articles: readonly { slug: string; title: string }[]; skills: readonly string[] };
export const EXPERTISE: readonly Expertise[] = [
  {
    "slug": "ai-engineer",
    "label": "AI Engineer",
    "title": "AI Engineer in Sri Lanka",
    "description": "Explore Thanuka Ellepola’s AI engineering portfolio: autonomous agents, retrieval-augmented generation (RAG), MCP tools and real-time voice AI.",
    "intro": "Based in Sri Lanka, I build AI applications that connect models to tools, evidence and real workflows. My public engineering projects focus on agent orchestration, retrieval-augmented generation, multilingual intent parsing and interactive AI systems.",
    "focus": "The engineering challenge is not merely generating a response: it is deciding what information to retrieve, which action to take and how to expose the result to the user.",
    "sections": [
      {
        "heading": "Agentic AI and grounded retrieval",
        "body": "In Job Hunter, a LangChain-orchestrated workflow scores opportunities before applying, uses FAISS retrieval to supply career context and integrates Playwright for browser automation. The repository documents a FAISS-backed knowledge base that retrieves five relevant context chunks, a suitability-ranking stage and a separate application agent. The dashboard provides a retrieval simulator and tracks outcomes, while screenshots and JSONL interaction logs support review. These are mechanisms for grounding and traceability; they do not guarantee that every generated claim is correct."
      },
      {
        "heading": "Tool integration and multilingual intent",
        "body": "Kapruka Flow AI uses the public Model Context Protocol (MCP) to turn English, Sinhala and Tanglish shopping requests into a structured intent frame. Its deterministic planner builds budget-aware cart alternatives and shows tool activity, without requiring an external LLM key."
      },
      {
        "heading": "Interactive generative AI",
        "body": "CareerForge AI explores voice-first interview practice and real-time market grounding through the Gemini Live API. It addresses a different engineering problem from batch automation: supporting low-latency interaction while supplying relevant context."
      }
    ],
    "projects": [
      {
        "slug": "ai-job-hunter",
        "why": "Agent orchestration, retrieval and browser automation."
      },
      {
        "slug": "kapruka-flow-ai",
        "why": "Structured multilingual intent, tool calls and budget-aware planning."
      },
      {
        "slug": "careerforge-ai",
        "why": "Voice interaction and real-time grounding."
      }
    ],
    "articles": [
      {
        "slug": "building-production-rag-pipelines-2026",
        "title": "Building production-ready RAG pipelines"
      },
      {
        "slug": "job-hunter-autonomous-rag-agent",
        "title": "Job Hunter: autonomous RAG agent"
      },
      {
        "slug": "agentic-commerce-model-context-protocol",
        "title": "Agentic commerce on MCP"
      },
      {
        "slug": "autonomous-agents-vs-traditional-automation",
        "title": "Autonomous agents vs traditional automation"
      }
    ],
    "skills": [
      "Python",
      "LangChain",
      "FAISS",
      "RAG",
      "Model Context Protocol",
      "FastAPI",
      "Gemini Live API",
      "Playwright"
    ]
  },
  {
    "slug": "data-scientist",
    "label": "Data Scientist",
    "title": "Data Scientist in Sri Lanka",
    "description": "Thanuka Ellepola’s data science portfolio covers healthcare payment prediction, statistical validation, financial forecasting and consumer sentiment analytics.",
    "intro": "Based in Sri Lanka, my data science work combines statistical reasoning, predictive modelling and practical operational questions. My public projects draw on experience in healthcare revenue cycle management and independent analytics research.",
    "focus": "A useful model needs a clearly defined target, a defensible validation method and results interpreted in the context of the decision it supports. A high score on its own is not a guarantee of future performance.",
    "sections": [
      {
        "heading": "Healthcare payment prediction",
        "body": "My healthcare forecasting study compares four models on more than 28,000 preprocessed records from 2022–2024. On a chronological hold-out, the neural network reached R² = 0.9191 for the fraction of a bill paid within 90 days; Random Forest had the lowest MAE (0.0016033). Aggregate revenue forecasting had much weaker fit (R² = 0.1246). These are reported historical results, not a claim of production or external validation."
      },
      {
        "heading": "Financial forecasting and statistical validation",
        "body": "The statistical application compares model performance, examines error distributions and supports sensitivity analysis. This work is about evaluating whether modelling assumptions and error behaviour support meaningful conclusions, rather than choosing a model solely because its headline metric is higher."
      },
      {
        "heading": "Consumer sentiment and large-scale data",
        "body": "ReviewRadar AI combines multi-threaded ETL, VADER sentiment features and ensemble models to analyse review data. The public case study reports processing more than seven million data points. It demonstrates a workflow from unstructured data ingestion to analytical interpretation."
      }
    ],
    "projects": [
      {
        "slug": "healthcare-payment-forecasting",
        "why": "Regression modelling and healthcare revenue-cycle decisions."
      },
      {
        "slug": "financial-forecast-modeling",
        "why": "Statistical comparisons, sensitivity analysis and error validation."
      },
      {
        "slug": "reviewradar-ai",
        "why": "Large-scale review processing and sentiment analytics."
      }
    ],
    "articles": [
      {
        "slug": "healthcare-rcm-payment-prediction",
        "title": "Machine learning for healthcare revenue forecasting and payment prediction"
      },
      {
        "slug": "statistical-rigor-before-machine-learning",
        "title": "Statistical rigor before machine learning"
      },
      {
        "slug": "reviewradar-sentiment-ensemble-metrics",
        "title": "ReviewRadar: sentiment ensemble metrics"
      }
    ],
    "skills": [
      "Python",
      "R",
      "Pandas",
      "Scikit-learn",
      "Random Forest",
      "Neural Networks",
      "Statistics",
      "Predictive Analytics",
      "XGBoost"
    ]
  },
  {
    "slug": "ai-architect",
    "label": "AI Architect",
    "title": "AI Solutions Architect in Sri Lanka",
    "description": "Explore AI system architecture through Thanuka Ellepola’s public projects in agent orchestration, tenant isolation, local AI and enterprise auditing.",
    "intro": "My AI architecture portfolio focuses on how intelligent components fit into a wider software system. The design questions include data boundaries, orchestration, model choice, observability and how the application remains usable when an AI component is unavailable.",
    "focus": "The appropriate architecture depends on the workflow. An agent is not a substitute for deterministic business rules, and tenant isolation belongs in the system design rather than only in the interface.",
    "sections": [
      {
        "heading": "Orchestration and separation of responsibilities",
        "body": "RevOps AI demonstrates an architecture with distinct executive, engineering and machine-learning agent pods, combined with auditing logic and scikit-learn forecasting. The platform uses FastAPI, React and Docker. Its design separates analytical tasks and application responsibilities rather than treating a model as the entire product."
      },
      {
        "heading": "Local AI and data boundaries",
        "body": "TrainIQ integrates locally hosted AI through Ollama with a Flask application. The published architecture describes tenant-scoped PostgreSQL, per-tenant MongoDB GridFS storage and Redis-backed limits. Its web, platform console and operations-worker topology separates responsibilities; Prometheus and Grafana provide observability."
      },
      {
        "heading": "Deterministic execution alongside AI",
        "body": "Kapruka Flow AI shows why orchestration can be deterministic even when the interface accepts natural language. Its planner constrains cart choices by budget and exposes MCP tool calls in an activity feed. These are concrete design choices that make execution more inspectable."
      }
    ],
    "projects": [
      {
        "slug": "revops-ai",
        "why": "Separation of agent and auditing responsibilities."
      },
      {
        "slug": "trainiq",
        "why": "Local AI, tenant boundaries and production topology."
      },
      {
        "slug": "kapruka-flow-ai",
        "why": "Deterministic planning and observable tool execution."
      }
    ],
    "articles": [
      {
        "slug": "revops-ai-multi-agent-rcm-auditing",
        "title": "RevOps AI: multi-agent architecture"
      },
      {
        "slug": "trainiq-multi-tenant-lms-local-ai",
        "title": "TrainIQ: multi-tenant isolation and local AI"
      },
      {
        "slug": "autonomous-agents-vs-traditional-automation",
        "title": "When to use agents or traditional automation"
      }
    ],
    "skills": [
      "System Architecture",
      "Agent Orchestration",
      "Ollama",
      "MCP",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Docker",
      "Observability"
    ]
  },
  {
    "slug": "machine-learning-engineer",
    "label": "Machine Learning Engineer",
    "title": "Machine Learning Engineer in Sri Lanka",
    "description": "Thanuka Ellepola’s applied ML engineering projects cover PyTorch multitask learning, transfer learning, ensemble models and predictive pipelines.",
    "intro": "My machine learning engineering portfolio focuses on model architecture, training, evaluation and connecting trained models to usable applications. The projects span computer vision, sentiment classification and tabular regression.",
    "focus": "An engineering-oriented evaluation asks whether the model can produce the required outputs reliably under the constraints of the data and application, as well as how its predictive performance was measured.",
    "sections": [
      {
        "heading": "Multitask computer vision",
        "body": "Sustainable Vision uses one Places365-pretrained ResNet-50 backbone with three task heads for scene categories, binary scene attributes and five-class emission estimation. The emission head was fine-tuned using the Intel Image Classification dataset while the trunk was frozen to limit catastrophic forgetting. This is an estimation task, not direct measurement of carbon emissions from a photograph."
      },
      {
        "heading": "Ensemble sentiment pipelines",
        "body": "ReviewRadar AI combines ETL, VADER sentiment scores and ensemble ML models. Its architecture links preprocessing and feature generation with model inference and analysis, illustrating why an ML system includes the data pipeline as well as the estimator."
      },
      {
        "heading": "Regression models in operational applications",
        "body": "The healthcare payment forecasting project compares Random Forest and Neural Networks in a payment-prediction setting. RevOps AI uses scikit-learn forecasts within a wider auditing platform. Together these projects demonstrate the distinction between training a model and making predictions available to an application."
      }
    ],
    "projects": [
      {
        "slug": "sustainable-vision",
        "why": "PyTorch, shared representations, task heads and transfer learning."
      },
      {
        "slug": "reviewradar-ai",
        "why": "ETL, feature generation and ensemble sentiment models."
      },
      {
        "slug": "healthcare-payment-forecasting",
        "why": "Tabular regression and model evaluation."
      },
      {
        "slug": "revops-ai",
        "why": "Integration of predictive models with an application."
      }
    ],
    "articles": [
      {
        "slug": "multitask-deep-learning-scene-emission",
        "title": "One backbone, three heads: multitask learning"
      },
      {
        "slug": "reviewradar-sentiment-ensemble-metrics",
        "title": "ReviewRadar: ensemble sentiment metrics"
      },
      {
        "slug": "healthcare-rcm-payment-prediction",
        "title": "Healthcare payment prediction"
      }
    ],
    "skills": [
      "PyTorch",
      "ResNet-50",
      "Transfer Learning",
      "Multitask Learning",
      "Scikit-learn",
      "XGBoost",
      "Python",
      "Feature Engineering"
    ]
  },
  {
    "slug": "full-stack-developer",
    "label": "Full-Stack Developer",
    "title": "Full-Stack AI Developer in Sri Lanka",
    "description": "Explore Thanuka Ellepola’s full-stack development work: SaaS, Flask, FastAPI, React, Next.js, databases, authentication and workflow systems.",
    "intro": "My full-stack development portfolio covers web interfaces, application APIs, authentication, data storage and operational workflows. I build software around the problem it needs to solve, including applications that integrate AI as one part of the product.",
    "focus": "A complete application needs more than an attractive front end: it needs well-defined backend responsibilities, appropriate storage, access controls and a maintainable delivery process.",
    "sections": [
      {
        "heading": "Multi-tenant SaaS and secure workflows",
        "body": "TrainIQ is a Flask corporate learning platform with courses, timed assessments, task management and Stripe billing. Its documented design combines PostgreSQL, MongoDB GridFS and Redis, with distinct web and operations processes. My prior professional experience includes implementing two-factor authentication, rate limiting and account-lock logic."
      },
      {
        "heading": "Frontend and API integration",
        "body": "RevOps AI pairs a React interface with FastAPI services and predictive analytics dashboards. Kapruka Flow AI uses Next.js and FastAPI for multilingual shopping intent, cart planning and tool activity. These projects show how backend logic can be exposed through a task-oriented user interface."
      },
      {
        "heading": "Workflow-oriented web systems",
        "body": "The disaster management project provides a centralised hub for relief reporting, resource tracking and volunteer coordination. Its published case study describes PHP and MySQL. Across these projects, database-backed workflows and clear application boundaries are common requirements, regardless of the frontend framework."
      }
    ],
    "projects": [
      {
        "slug": "trainiq",
        "why": "Multi-tenant SaaS, databases, billing and access controls."
      },
      {
        "slug": "revops-ai",
        "why": "React, FastAPI and operational dashboards."
      },
      {
        "slug": "kapruka-flow-ai",
        "why": "Next.js frontend and an API-based orchestrator."
      },
      {
        "slug": "disaster-management-system",
        "why": "Database-backed coordination workflows."
      }
    ],
    "articles": [
      {
        "slug": "trainiq-multi-tenant-lms-local-ai",
        "title": "TrainIQ: architecture of a corporate LMS"
      },
      {
        "slug": "revops-ai-multi-agent-rcm-auditing",
        "title": "RevOps AI: auditing platform"
      },
      {
        "slug": "agentic-commerce-model-context-protocol",
        "title": "Agentic commerce: from intent to checkout"
      }
    ],
    "skills": [
      "Next.js",
      "React",
      "TypeScript",
      "Flask",
      "FastAPI",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "PHP",
      "MySQL",
      "GitHub Actions"
    ]
  }
];
