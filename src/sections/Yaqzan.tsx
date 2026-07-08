import { Check, Wrench, Layers, Shield, ArrowUpRight } from "lucide-react";
import { YoutubeIcon } from "@/components/icons";
import {
  yaqzanIntro,
  yaqzanProducts,
  inferenceCaseStudy,
  type YaqzanProduct,
} from "@/data/yaqzan";
import { Container, SectionHeading, StatusBadge } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { FlowDiagram, toSteps } from "@/components/FlowDiagram";
import { useSpotlight } from "@/hooks/useSpotlight";

const inference = yaqzanProducts.find((p) => p.id === "the-inference")!;
const others = yaqzanProducts.filter((p) => p.id !== "the-inference");

export function Yaqzan() {
  const featuredSp = useSpotlight<HTMLElement>();
  return (
    <section id="yaqzan" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          label="yaqzan technologies"
          title={yaqzanIntro.title}
          description={yaqzanIntro.subtitle}
        />
        <Reveal className="mt-4 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {yaqzanIntro.role}
          </span>
          <a
            href="https://yaqzantechnologies.online"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent transition-colors hover:border-accent/70"
          >
            Visit yaqzantechnologies.online
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>

        {/* Featured — The Inference */}
        <Reveal className="mt-10">
          <article
            ref={featuredSp.ref}
            onMouseMove={featuredSp.onMouseMove}
            className="card spotlight overflow-hidden p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="mono-label">{inference.category}</div>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">
                  {inference.name}
                </h3>
              </div>
              <StatusBadge>{inference.status}</StatusBadge>
            </div>

            <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_0.82fr]">
              <div>
                <p className="text-[15px] leading-relaxed text-muted">{inference.concept}</p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {inference.points?.map((p) => (
                    <li key={p} className="flex gap-2 text-sm text-fg/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span className="leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>

                {/* Engineering challenge */}
                <div className="mt-6 rounded-xl border border-accent/25 bg-accent-soft p-4">
                  <div className="flex items-center gap-2 text-accent">
                    <Wrench className="h-4 w-4" />
                    <span className="mono-label">{inferenceCaseStudy.challengeTitle}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-fg/90">
                    {inferenceCaseStudy.challenge}
                  </p>
                </div>

                {/* Why not fully generative */}
                <div className="mt-4 rounded-xl border border-border bg-surface-2/50 p-4">
                  <div className="flex items-center gap-2 text-fg">
                    <Layers className="h-4 w-4 text-accent" />
                    <span className="mono-label !text-fg">{inferenceCaseStudy.hybridTitle}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{inferenceCaseStudy.hybrid}</p>
                </div>

                <a
                  href="https://www.youtube.com/@TheInference-T"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent/40 hover:text-accent"
                >
                  <YoutubeIcon className="h-4 w-4" /> Watch it in action
                </a>
              </div>

              {/* Pipeline */}
              <div className="rounded-xl border border-border bg-surface-2/40 p-5">
                <div className="mb-4 mono-label">pipeline</div>
                <FlowDiagram steps={toSteps(inference.flow ?? [])} />
              </div>
            </div>
          </article>
        </Reveal>

        {/* KAVAL + HADI */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {others.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProductCard({ product }: { product: YaqzanProduct }) {
  const sp = useSpotlight<HTMLElement>();
  return (
    <article
      ref={sp.ref}
      onMouseMove={sp.onMouseMove}
      className="card spotlight flex h-full flex-col p-6 sm:p-7"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="mono-label">{product.category}</div>
          <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">{product.name}</h3>
        </div>
        <span className="rounded-full border border-border px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted">
          {product.status}
        </span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted">{product.concept}</p>

      <ul className="mt-5 space-y-2">
        {product.points?.map((p) => (
          <li key={p} className="flex gap-2 text-sm text-fg/85">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
            <span className="leading-relaxed">{p}</span>
          </li>
        ))}
      </ul>

      {product.flow && (
        <div className="mt-6 rounded-xl border border-border bg-surface-2/40 p-4">
          <div className="mb-3 mono-label">concept flow</div>
          <FlowDiagram steps={toSteps(product.flow)} />
        </div>
      )}

      {product.id === "kaval" && <KavalPreview />}
    </article>
  );
}

/** Subtle Kannada-first security preview for KAVAL. */
function KavalPreview() {
  return (
    <div className="mt-6 rounded-xl border border-border bg-surface-2/40 p-4">
      <div className="mb-3 mono-label">interface preview</div>
      <div className="flex items-center gap-4 rounded-lg border border-border bg-surface p-4">
        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-accent/40">
          <Shield className="h-5 w-5 text-accent" />
        </div>
        <div className="min-w-0">
          <div className="font-display text-lg font-semibold">ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ</div>
          <div className="text-xs text-muted">Digital safety · Kannada-first</div>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
        <span className="rounded-md border border-border px-2 py-1 text-muted">Scam awareness</span>
        <span className="rounded-md border border-border px-2 py-1 text-muted">Threat checks</span>
        <span className="rounded-md border border-border px-2 py-1 text-muted">ಕನ್ನಡ</span>
      </div>
    </div>
  );
}
