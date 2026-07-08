import { philosophy, currentlyBuilding } from "@/data/philosophy";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

export function Philosophy() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading label="philosophy" title="How I think about AI engineering" />

        <RevealGroup className="mt-10 grid gap-5 md:grid-cols-3">
          {philosophy.map((p, i) => (
            <RevealItem key={p.title} className="card flex h-full flex-col p-6">
              <span className="font-mono text-sm text-accent">0{i + 1}</span>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-tight">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Currently building */}
        <Reveal className="mt-16">
          <div className="mono-label">currently building & exploring</div>
          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
            Active engineering directions
          </h3>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {currentlyBuilding.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2 text-sm text-fg/85"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
