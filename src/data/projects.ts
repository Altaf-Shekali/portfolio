export type CaseStudy = {
  problem: string;
  approach: string;
  architecture: string[];
  challenges: string[];
  decisions: string[];
  status: string;
};

export type Project = {
  id: string;
  name: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  features: string[];
  tech: string[];
  featured?: boolean;
  caseStudy?: CaseStudy;
  links?: { github?: string; demo?: string };
};

export const projectCategories = [
  "All",
  "GenAI",
  "RAG",
  "Computer Vision",
  "Full-Stack",
] as const;
export type ProjectCategory = Exclude<(typeof projectCategories)[number], "All">;

export const projects: Project[] = [
  {
    id: "driving-scenarios",
    name: "AI Driving Scenario Generation",
    category: "GenAI",
    featured: true,
    tagline: "LLM pipeline → validated ASAM OpenSCENARIO files",
    description:
      "A structured, multi-stage LLM pipeline that turns real-world driving and accident information into validated, simulator-ready driving scenarios. (Professional work — internal implementation details omitted.)",
    features: [
      "Structured multi-step generation instead of one unrestricted LLM call",
      "Deterministic checks alongside the LLM: placement, time-to-collision, lane consistency",
      "Headless simulation validation (esmini) with automated repair loops",
      "Evaluation harness scoring schema validity, simulation, outcome & plausibility",
      "Road grounding via OpenDRIVE (road ID, S-distance, junction) + GPS-to-road resolution",
      "Collision descriptions that preserve exact manner with controlled variation",
    ],
    tech: [
      "Python",
      "LangChain",
      "LLMs",
      "Structured Generation",
      "ASAM OpenSCENARIO",
      "OpenDRIVE",
      "esmini",
      "AI Evaluation",
    ],
    caseStudy: {
      problem:
        "A single unrestricted LLM call cannot reliably produce valid, simulator-ready scenario files. Output must be schema-correct, physically plausible, and grounded in real road geometry — every time, not just occasionally. And you can't trust the model's word that it worked.",
      approach:
        "Break generation into smaller validated steps, run deterministic logic alongside the LLM where correctness is non-negotiable, ground everything in real road geometry, then prove the scenario in a real simulator — with automated repair when it fails and a harness to score quality reproducibly.",
      architecture: [
        "Real-world accident & driving input (incl. crash GPS)",
        "Road grounding — OpenDRIVE road ID, S-distance, junction; GPS → on-road position",
        "Structured multi-step LLM generation",
        "Deterministic checks — placement, time-to-collision, lane consistency",
        "Headless simulation (esmini) + automated repair loop",
        "Evaluation harness — schema, simulation, outcome, plausibility",
        "Validated .xosc scenario",
      ],
      challenges: [
        "Guaranteeing schema-valid, physically plausible output on every run — not occasionally",
        "Correcting hallucination-prone reasoning without throwing away the LLM's usefulness",
        "Confirming the intended collision actually reproduces in simulation",
        "Scoring scenario quality reproducibly and cheaply enough to track regressions",
      ],
      decisions: [
        "Deterministic checks (placement, TTC, lane consistency) run alongside the LLM, not instead of it",
        "Validate in a real simulator with automated repair loops rather than trusting the output",
        "Build an evaluation harness for reproducible, low-cost scoring and regression tracking",
        "Evaluate multiple open-weight models rather than defaulting to one",
      ],
      status: "Professional work in progress at Vayavya Labs. Confidential details omitted.",
    },
  },
  {
    id: "noteninja",
    name: "NoteNinja AI",
    category: "RAG",
    featured: true,
    tagline: "RAG learning assistant with grounded, cited answers",
    description:
      "An AI learning assistant that answers questions from academic and technical documents while preserving source grounding and page-level citations.",
    features: [
      "Multi-PDF knowledge base with vector search",
      "Retrieval-Augmented Generation with source citations",
      "Page-level source references",
      "OCR for images and scanned content",
      "Voice input and multi-document comparison",
      "Smart fallback when answers aren't in the uploaded material",
      "Student / teacher roles, analytics, search-history and progress tracking",
    ],
    links: { github: "https://github.com/Altaf-Shekali/NoteNinja-Smart-Study-Assistant" },
    tech: [
      "Python",
      "FastAPI",
      "LangChain",
      "FAISS",
      "Hugging Face Embeddings",
      "Gemini",
      "Ollama",
      "OCR",
      "React",
      "Tailwind CSS",
    ],
    caseStudy: {
      problem:
        "LLMs answer confidently even when they're wrong. For a learning tool, an ungrounded answer is worse than no answer — students need to trust and verify what they read.",
      approach:
        "Ground every answer in the user's own documents using retrieval, return page-level citations, and fall back gracefully when the material genuinely doesn't contain the answer.",
      architecture: [
        "Upload PDFs / scans",
        "OCR + chunking",
        "Embeddings → FAISS vector index",
        "Query → retrieve relevant chunks",
        "Grounded generation with citations",
        "Answer + page-level sources (or honest fallback)",
      ],
      challenges: [
        "Keeping answers grounded and citable rather than fluent-but-wrong",
        "Handling scanned/image content via OCR",
        "Deciding when to say 'not found' instead of hallucinating",
      ],
      decisions: [
        "Citations and page references as a first-class output, not an afterthought",
        "Explicit fallback path instead of forcing an answer",
        "Local (Ollama) and hosted (Gemini) model options for flexibility",
      ],
      status: "Built as a full-stack RAG application.",
    },
  },
  {
    id: "forest-fire",
    name: "Forest Fire Detection",
    category: "Computer Vision",
    tagline: "ResNet18 image/video fire detection",
    description:
      "A computer-vision system that detects forest fires from images and video, with a configurable alert workflow.",
    features: [
      "ResNet18-based classification",
      "Image and video processing",
      "Configurable confidence thresholds",
      "Alert workflow integration",
      "Streamlit interface",
    ],
    links: { github: "https://github.com/Altaf-Shekali/forest_fire_detection-ai" },
    tech: ["Python", "PyTorch", "ResNet18", "OpenCV", "Streamlit"],
  },
  {
    id: "pneumonia",
    name: "Pneumonia Detection from Chest X-rays",
    category: "Computer Vision",
    tagline: "Deep-learning X-ray classification experiment",
    description:
      "A deep-learning experiment classifying chest X-ray images into normal and pneumonia categories, with attention to class imbalance. Research/experimentation only — not a clinical or diagnostic tool.",
    features: [
      "Dataset preparation and training workflow",
      "Evaluation with class-imbalance awareness",
      "Computer-vision experimentation",
    ],
    links: { github: "https://github.com/Altaf-Shekali/pneumonia_detection_ai" },
    tech: ["Python", "PyTorch", "Deep Learning", "Computer Vision"],
  },
  {
    id: "khana-khazana",
    name: "Khana Khazana",
    category: "Full-Stack",
    tagline: "Meal-subscription platform concept",
    description:
      "A meal-subscription platform concept connecting users with subscription-based kitchen plans, including payments and QR-based meal redemption.",
    features: [
      "User authentication and membership plans",
      "Razorpay payment integration",
      "QR-based meal redemption and remaining-meal tracking",
      "Kitchen management workflows and admin interface",
      "MongoDB-backed user and subscription data",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Razorpay"],
  },
];
