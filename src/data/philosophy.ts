export type Principle = { title: string; body: string };

export const philosophy: Principle[] = [
  {
    title: "Models are components, not products",
    body: "A useful AI product needs orchestration, retrieval, validation, observability, fallback handling, and reliable interfaces around the model. The model is one part of the system, not the system itself.",
  },
  {
    title: "Reliability matters more than impressive demos",
    body: "A single successful generation is easy to show. Building a pipeline that runs repeatedly and predictably — and fails gracefully when it has to — is the harder engineering problem.",
  },
  {
    title: "Use AI where it makes engineering sense",
    body: "Not every part of a system should be generative. Deterministic logic, APIs, retrieval, and conventional software are often cheaper, faster, and more reliable — and I use them when they are.",
  },
];

export const currentlyBuilding = [
  "Autonomous AI workflows",
  "Agentic systems",
  "Long-term AI memory",
  "Multilingual AI products",
  "Structured LLM generation",
  "AI evaluation & reliability",
  "AI-powered media automation",
  "Locally relevant AI products for Indian users",
];
