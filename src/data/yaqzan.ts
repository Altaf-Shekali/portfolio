export type YaqzanProduct = {
  id: string;
  name: string;
  category: string;
  status: string;
  concept: string;
  points?: string[];
  flow?: string[];
  featured?: boolean;
};

export const yaqzanIntro = {
  title: "Building through Yaqzan Technologies",
  subtitle:
    "An independent product-building initiative focused on practical AI, intelligent automation, and locally relevant technology.",
  role: "Building Yaqzan Technologies",
};

export const yaqzanProducts: YaqzanProduct[] = [
  {
    id: "the-inference",
    name: "The Inference",
    category: "Autonomous AI Content Studio",
    status: "Working system",
    featured: true,
    concept:
      "A working autonomous AI content system that operates multiple content channels from a single machine through scheduled AI workflows — from topic discovery all the way to scheduled publishing.",
    points: [
      "Scheduled topic discovery and automated research workflows",
      "AI-assisted script generation for long-form and Shorts",
      "English, Hindi, and Kannada workflows with multilingual voice synthesis",
      "Context-aware B-roll sourcing via the Pexels API, with auto-generated search queries per scene",
      "Programmatic video rendering and metadata generation",
      "Scheduled YouTube publishing across multiple channels",
      "Local management dashboard and daily automated execution",
    ],
    flow: [
      "Scheduled Trigger",
      "Topic Discovery",
      "Research",
      "Script Generation",
      "Multilingual Adaptation",
      "Voice Synthesis",
      "B-Roll Search",
      "Programmatic Rendering",
      "Metadata Generation",
      "Scheduled Publishing",
    ],
  },
  {
    id: "kaval",
    name: "KAVAL",
    category: "Kannada-first Digital Safety Platform",
    status: "In development",
    concept:
      "A locally relevant digital-safety initiative designed around Kannada-first accessibility and practical cyber-awareness — helping regional-language users recognise scams and everyday digital threats.",
    points: [
      "Kannada-first user experience, built for regional-language users",
      "Digital safety education and cyber-awareness",
      "Scam and threat awareness for India-specific frauds",
      "Practical, AI-assisted safety experiences",
    ],
  },
  {
    id: "hadi",
    name: "HADI",
    category: "Personal AI & Intelligent Automation",
    status: "In development",
    concept:
      "An exploration of a personal AI system built around memory, context, tools, and intelligent automation — a step toward agentic, context-aware personal software.",
    points: [
      "Persistent, contextual memory",
      "Personal AI interaction and tool usage",
      "Context-aware workflows and intelligent automation",
      "Agentic system design",
    ],
    flow: ["User", "Conversation", "Memory & Context", "Reasoning", "Tools", "Actions"],
  },
];

// Extra case-study content specific to The Inference.
export const inferenceCaseStudy = {
  challengeTitle: "Engineering challenge",
  challenge:
    "The difficult part was not generating one script or one video. The real engineering challenge was making every stage work together reliably as one scheduled system.",
  hybridTitle: "Why not fully generative video?",
  hybrid:
    "Generative video is intentionally not the default: cost, latency, and consistency are currently unsuitable for a daily automated pipeline running across multiple channels. The direction is a hybrid system — stock footage for common scenes, plus selective generated video for scenes that stock footage cannot represent effectively.",
};
