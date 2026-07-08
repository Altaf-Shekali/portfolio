import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "@/data/projects";
import { FlowDiagram, toSteps } from "@/components/FlowDiagram";
import { GithubIcon } from "@/components/icons";
import { Tag } from "@/components/ui";

export function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const cs = project.caseStudy;
  if (!cs) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto p-4 sm:p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="card relative z-10 my-auto w-full max-w-3xl p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="mono-label">{project.category} · case study</div>
            <h3 id="case-study-title" className="mt-2 font-display text-2xl font-semibold tracking-tight">
              {project.name}
            </h3>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border text-muted hover:text-fg"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <Block label="Problem">{cs.problem}</Block>
          <Block label="Engineering approach">{cs.approach}</Block>

          <div>
            <div className="mono-label mb-3">system architecture</div>
            <div className="rounded-xl border border-border bg-surface-2/40 p-5">
              <FlowDiagram steps={toSteps(cs.architecture)} interactive={false} />
            </div>
          </div>

          <ListBlock label="Technical challenges" items={cs.challenges} />
          <ListBlock label="Key decisions" items={cs.decisions} />
          <Block label="Current status">{cs.status}</Block>

          <div>
            <div className="mono-label mb-3">stack</div>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </div>

          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent/40 hover:text-accent"
            >
              <GithubIcon className="h-4 w-4" /> View code on GitHub
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mono-label mb-2">{label}</div>
      <p className="text-[15px] leading-relaxed text-fg/90">{children}</p>
    </div>
  );
}

function ListBlock({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <div className="mono-label mb-2">{label}</div>
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it} className="flex gap-2.5 text-sm text-fg/85">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
            <span className="leading-relaxed">{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
