/**
 * Central profile & configuration.
 * Update these values to change contact links, resume, and hero copy site-wide.
 */
export const profile = {
  name: "Altaf Shekali",
  roles: [
    "AI Engineer",
    "Generative AI Engineer",
    "AI Product Builder",
    "Building Yaqzan Technologies",
  ],
  // The one-line narrative of the site.
  narrative: "I build AI systems that turn complex workflows into reliable products.",

  statusLabel: "Building AI systems, agents, and automation products",

  hero: {
    heading:
      "AI Engineer building intelligent systems, automation pipelines, and AI-powered products.",
    supporting:
      "I'm Altaf Shekali, a Generative AI Engineer and product builder working across LLM applications, AI agents, autonomous workflows, RAG systems, intelligent automation, and applied AI. I'm also building practical AI products through Yaqzan Technologies.",
  },

  // Real, verifiable links. Swap the resume path once the PDF is added to /public.
  links: {
    github: "https://github.com/Altaf-Shekali",
    linkedin: "https://www.linkedin.com/in/altaf-shekali",
    email: "altafshekali16@gmail.com",
    // Drop the file at public/Altaf-Shekali-Resume.pdf, or point this at a hosted URL.
    resume: "/Altaf-Shekali-Resume.pdf",
  },
} as const;

export type Profile = typeof profile;
