import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  FileText,
  Mail,
  FileInput,
  BrainCircuit,
  Database,
  Workflow,
  PackageCheck,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/data/profile";
import { Container, StatusBadge } from "@/components/ui";
import { FlowDiagram, type FlowStep } from "@/components/FlowDiagram";

const heroFlow: FlowStep[] = [
  { label: "Input", icon: FileInput, note: "Data, documents, real-world signals" },
  { label: "AI Reasoning", icon: BrainCircuit, note: "LLMs, structured generation" },
  { label: "Tools & Retrieval", icon: Database, note: "RAG, APIs, function calling" },
  { label: "Automation", icon: Workflow, note: "Orchestration & validation" },
  { label: "Real-World Output", icon: PackageCheck, note: "Reliable product behavior" },
];

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  };
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 grid-faint opacity-40 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_65%)]" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item}>
              <StatusBadge>{profile.statusLabel}</StatusBadge>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl"
            >
              {profile.hero.heading}
            </motion.h1>

            <motion.p variants={item} className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
              {profile.hero.supporting}
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-fg transition-transform hover:-translate-y-0.5"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={profile.links.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-border-strong"
              >
                <FileText className="h-4 w-4" /> View Resume
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-8 flex items-center gap-3">
              <Social href={profile.links.github} label="GitHub">
                <GithubIcon className="h-4 w-4" />
              </Social>
              <Social href={profile.links.linkedin} label="LinkedIn">
                <LinkedinIcon className="h-4 w-4" />
              </Social>
              <Social href={`mailto:${profile.links.email}`} label="Email">
                <Mail className="h-4 w-4" />
              </Social>
            </motion.div>
          </motion.div>

          {/* Right — system architecture */}
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="card relative p-6 sm:p-7"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="mono-label">system.architecture</span>
              <span className="font-mono text-[11px] text-faint">how i build</span>
            </div>
            <FlowDiagram steps={heroFlow} pulseOnMount />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-accent/40 hover:text-accent"
    >
      {children}
    </a>
  );
}
