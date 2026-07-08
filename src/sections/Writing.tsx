import { ArrowUpRight, PenLine } from "lucide-react";
import { writingNotes } from "@/data/writing";
import { Container, SectionHeading } from "@/components/ui";
import { RevealGroup, RevealItem } from "@/components/Reveal";

export function Writing() {
  return (
    <section id="writing" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          label="writing"
          title="Field notes"
          description="Short notes on how I actually build these systems. Longer write-ups coming as I publish them."
        />

        <RevealGroup className="mt-10 grid gap-5 md:grid-cols-3">
          {writingNotes.map((note) => {
            const Wrapper = note.url ? "a" : "div";
            return (
              <RevealItem key={note.title}>
                <Wrapper
                  {...(note.url
                    ? { href: note.url, target: "_blank", rel: "noreferrer" }
                    : {})}
                  className={`card group flex h-full flex-col p-6 transition-colors ${
                    note.url ? "hover:border-accent/40" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <PenLine className="h-3.5 w-3.5 text-accent" />
                    <span className="mono-label">{note.tag}</span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold leading-snug tracking-tight">
                    {note.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{note.blurb}</p>
                  {note.url && (
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors group-hover:text-accent">
                      Read
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  )}
                </Wrapper>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
  );
}
