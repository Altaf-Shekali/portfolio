import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Star, ExternalLink } from "lucide-react";
import {
  projects,
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { Container, SectionHeading, Tag } from "@/components/ui";
import { GithubIcon } from "@/components/icons";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { useSpotlight } from "@/hooks/useSpotlight";

type Filter = (typeof projectCategories)[number];

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === (filter as ProjectCategory))),
    [filter],
  );

  return (
    <section id="projects" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          label="projects"
          title="Selected work"
          description="Applied AI, RAG, computer vision, and full-stack systems — a few chosen to show range and depth."
        />

        {/* Filters */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={filter === cat}
              onClick={() => setFilter(cat)}
              className={`rounded-lg border px-3.5 py-1.5 text-sm transition-colors ${
                filter === cat
                  ? "border-accent/40 bg-accent-soft text-accent"
                  : "border-border bg-surface text-muted hover:text-fg"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} onOpen={() => setSelected(project)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>

      <AnimatePresence>
        {selected && <CaseStudyModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const hasCase = Boolean(project.caseStudy);
  const sp = useSpotlight<HTMLElement>();
  return (
    <article
      ref={sp.ref}
      onMouseMove={sp.onMouseMove}
      className="card spotlight flex h-full flex-col p-5 transition-colors hover:border-border-strong"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="mono-label">{project.category}</span>
        {project.featured && (
          <span className="inline-flex items-center gap-1 text-[11px] text-accent">
            <Star className="h-3 w-3 fill-current" /> Featured
          </span>
        )}
      </div>

      <h3 className="mt-3 font-display text-lg font-semibold tracking-tight">{project.name}</h3>
      <div className="mt-1 text-[13px] text-accent/90">{project.tagline}</div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.slice(0, 5).map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
        {project.tech.length > 5 && (
          <span className="px-1 py-1 font-mono text-[11px] text-faint">
            +{project.tech.length - 5}
          </span>
        )}
      </div>

      <div
        className={`mt-5 flex items-center gap-4 border-t border-border pt-4 ${
          hasCase || project.links?.github || project.links?.demo ? "" : "hidden"
        }`}
      >
        {hasCase && (
          <button
            onClick={onOpen}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
          >
            Read case study
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        )}
        {project.links?.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
          >
            <GithubIcon className="h-4 w-4" /> Code
          </a>
        )}
        {project.links?.demo && (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
          >
            <ExternalLink className="h-4 w-4" /> Demo
          </a>
        )}
      </div>
    </article>
  );
}
