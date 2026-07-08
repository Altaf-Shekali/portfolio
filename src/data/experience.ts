export type Experience = {
  role: string;
  org: string;
  period: string;
  summary: string;
  highlights: string[];
  tech: string[];
  current?: boolean;
};

export const experiences: Experience[] = [
  {
    role: "Generative AI Engineer Intern",
    org: "Vayavya Labs",
    period: "Feb 2026 — Present",
    current: true,
    summary:
      "Building Generative AI applications for accident-data systems, ADAS workflows, and scenario-based simulation — turning real-world driving information into validated, simulator-ready scenarios.",
    highlights: [
      "Developed an LLM-powered pipeline that converts real-world accident and driving information into validated ASAM OpenSCENARIO (.xosc) files ready for simulation.",
      "Used a structured, multi-step generation approach — breaking the problem into smaller validated steps instead of relying on a single unrestricted LLM output — to improve reliability and output-format compliance.",
      "Built deterministic generation logic (placement, time-to-collision, and lane-consistency checks) that runs alongside the LLM to correct hallucination-prone reasoning and guarantee physically valid, well-formed output.",
      "Grounded scenarios in real road networks using OpenDRIVE (.xodr) data — road ID, S-distance, junction ID — and resolved crash GPS coordinates to exact on-road positions.",
      "Integrated automated scenario validation using esmini, running generated scenarios in headless simulation to confirm the intended collision actually reproduces — with automated repair loops for failures.",
      "Built an evaluation harness that scores scenarios on schema validity, successful simulation, correct outcome reproduction, and physical plausibility — with reproducible, low-cost scoring and regression tracking.",
      "Improved collision descriptions to preserve the exact collision manner while allowing controlled variation in speed and behavior.",
      "Applied prompt engineering, few-shot examples, and structured output generation with validation, and evaluated multiple open-weight language models for instruction-following and structured scenario generation.",
    ],
    tech: [
      "Python",
      "LangChain",
      "LLMs",
      "Prompt Engineering",
      "Structured Generation",
      "ASAM OpenSCENARIO",
      "OpenDRIVE",
      "esmini",
      "SUMO",
      "Scenario Validation",
      "ADAS",
      "AI Evaluation",
    ],
  },
  {
    role: "Data Annotator Intern",
    org: "IITM Pravartak Technologies Foundation",
    period: "Oct 2024 — Apr 2025",
    summary:
      "Worked on data preparation and evaluation workflows supporting AI initiatives, including datasets associated with large institutional AI programs.",
    highlights: [
      "AI data annotation and model-output evaluation.",
      "Transcription correction and language-data workflows.",
      "Data validation across large, institution-scale datasets.",
      "Wrote Python-based automation for repetitive validation tasks.",
    ],
    tech: ["Python", "Data Annotation", "Model-Output Evaluation", "Data Validation", "NLP Data"],
  },
];
