import { experiences } from "@/data/experience";
import { Container, SectionHeading, Tag, StatusBadge } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          label="experience"
          title="Professional AI engineering"
          description="Where I apply this work in a professional setting."
        />

        <div className="mt-12 space-y-4">
          {experiences.map((exp, i) => (
            <Reveal key={exp.org} delay={i * 0.05}>
              <article className="card relative overflow-hidden p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight">
                      {exp.role}
                    </h3>
                    <div className="mt-1 text-sm text-accent">{exp.org}</div>
                  </div>
                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    {exp.current && <StatusBadge>Current</StatusBadge>}
                    <span className="font-mono text-xs text-faint">{exp.period}</span>
                  </div>
                </div>

                <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted">
                  {exp.summary}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-sm text-fg/85">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
