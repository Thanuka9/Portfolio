// Only projects already published on the project timeline are included here.
export type PublicProject = { key: string; slug: string; tags: readonly string[]; github?: string; demo?: string };

export const PUBLIC_PROJECTS: readonly PublicProject[] = [
  {
    "key": "p1",
    "slug": "ai-job-hunter",
    "tags": [
      "LangChain",
      "Gemini 3.1",
      "FAISS",
      "Playwright",
      "RAG",
      "Python"
    ],
    "github": "https://github.com/Thanuka9/Job-Hunter",
    "demo": "https://codex-705252260340.us-west1.run.app/?repo=https%3A%2F%2Fgithub.com%2FThanuka9%2FJob-Hunter"
  },
  {
    "key": "p2",
    "slug": "healthcare-payment-forecasting",
    "tags": [
      "Scikit-learn",
      "Neural Networks",
      "Pandas",
      "Healthcare RCM",
      "Statistical Modeling"
    ]
  },
  {
    "key": "p3",
    "slug": "revops-ai",
    "tags": [
      "FastAPI",
      "React",
      "Scikit-learn",
      "Docker",
      "GCP",
      "Agentic AI"
    ],
    "github": "https://github.com/Thanuka9/RevOPs-AI"
  },
  {
    "key": "p4",
    "slug": "trainiq",
    "tags": [
      "Flask",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Ollama AI",
      "Stripe",
      "Multi-Tenant SaaS"
    ],
    "github": "https://github.com/Thanuka9/TrainIQ"
  },
  {
    "key": "p5",
    "slug": "careerforge-ai",
    "tags": [
      "Gemini 3.1",
      "Next.js",
      "Web Speech API",
      "Voice AI",
      "Real-time Grounding"
    ]
  },
  {
    "key": "p6",
    "slug": "reviewradar-ai",
    "tags": [
      "Python",
      "XGBoost",
      "PostgreSQL",
      "ETL",
      "Sentiment Analysis"
    ],
    "github": "https://github.com/Thanuka9/reviewradar_ai"
  },
  {
    "key": "p7",
    "slug": "codex",
    "tags": [
      "C++",
      "Python",
      "Algorithms",
      "Data Structures",
      "Competitive Coding"
    ]
  },
  {
    "key": "p8",
    "slug": "disaster-management-system",
    "tags": [
      "PHP",
      "MySQL",
      "JavaScript",
      "Disaster Recovery",
      "System Design"
    ]
  },
  {
    "key": "p9",
    "slug": "financial-forecast-modeling",
    "tags": [
      "R",
      "Statistics",
      "Predictive Modeling",
      "Hypothesis Testing",
      "Financial Analytics"
    ]
  },
  {
    "key": "p10",
    "slug": "kapruka-flow-ai",
    "tags": [
      "Model Context Protocol",
      "FastAPI",
      "Next.js",
      "Agentic AI",
      "Multilingual NLP"
    ],
    "github": "https://github.com/Thanuka9/kapruka-flow-AI",
    "demo": "https://kapruka-flow-ai.vercel.app"
  },
  {
    "key": "p11",
    "slug": "sustainable-vision",
    "tags": [
      "PyTorch",
      "ResNet-50",
      "Multitask Learning",
      "Transfer Learning",
      "Computer Vision"
    ],
    "github": "https://github.com/Thanuka9/Sustainable-Vision-Multitask-Scene-Emission-Estimation-Model"
  }
];
