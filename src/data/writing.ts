export type WritingNote = {
  title: string;
  tag: string;
  blurb: string;
  /** Optional link to a full write-up. Without it, the note reads inline (no dead link). */
  url?: string;
};

/**
 * Short engineering notes. These are starter notes drawn from real decisions on this site —
 * edit them, replace them, or expand any into a full post and add a `url`.
 */
export const writingNotes: WritingNote[] = [
  {
    title: "Deterministic checks beat pure LLM output",
    tag: "Reliability",
    blurb:
      "In scenario generation the LLM is great at intent and bad at guarantees. Running placement, time-to-collision and lane-consistency checks alongside it — and validating in a real simulator with repair loops — is what turns 'usually works' into 'works every run'.",
  },
  {
    title: "Stock footage vs generative video — and when each wins",
    tag: "The Inference",
    blurb:
      "Generative video is impressive in a demo and unsuitable for a daily multi-channel pipeline: cost, latency, and consistency. The pragmatic answer is hybrid — stock for common scenes, generation only where stock genuinely can't represent the shot.",
  },
  {
    title: "Grounded answers beat fluent ones",
    tag: "RAG",
    blurb:
      "For a learning assistant, a confident wrong answer is worse than 'not found'. Page-level citations and an explicit fallback path matter more than making the model sound smart.",
  },
];
