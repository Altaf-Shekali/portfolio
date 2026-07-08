import { ArrowRight } from "lucide-react";
import { about } from "@/data/about";
import { Container, SectionHeading, Tag } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <Container>
        <SectionHeading label="about" title={about.title} />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="text-lg leading-relaxed text-fg/90">{about.body}</p>

            <div className="mt-8">
              <div className="mono-label mb-3">focus areas</div>
              <div className="flex flex-wrap gap-2">
                {about.interests.map((i) => (
                  <Tag key={i}>{i}</Tag>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Progression timeline */}
          <Reveal direction="left">
            <div className="card p-6">
              <div className="mono-label mb-5">progression</div>
              <ol className="space-y-0">
                {about.timeline.map((step, i) => {
                  const last = i === about.timeline.length - 1;
                  return (
                    <li key={step} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <span
                          className={`mt-0.5 h-2.5 w-2.5 rounded-full ${
                            last ? "bg-accent" : "bg-faint"
                          }`}
                        />
                        {!last && <span className="my-1 w-px flex-1 bg-border" />}
                      </div>
                      <div className={`pb-6 ${last ? "" : ""}`}>
                        <span className="font-mono text-[11px] text-faint">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div className="flex items-center gap-1.5 text-sm font-medium">
                          {step}
                          {last && <ArrowRight className="h-3.5 w-3.5 text-accent" />}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
