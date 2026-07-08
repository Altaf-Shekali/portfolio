import { useState } from "react";
import { Mail, Check, Copy, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — the mailto button still works */
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <Container>
        <div className="card overflow-hidden p-8 sm:p-12">
          <SectionHeading
            label="contact"
            title="Let's build something useful."
            description="I'm interested in AI engineering, Generative AI systems, agentic workflows, intelligent automation, and ambitious product ideas where AI can create real value."
          />

          <Reveal className="mt-8">
            {/* Email + copy */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.links.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-fg transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" /> {profile.links.email}
              </a>
              <button
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-3 text-sm text-muted transition-colors hover:text-fg"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" /> Copy
                  </>
                )}
              </button>
            </div>

            {/* Social */}
            <div className="mt-4 flex flex-wrap gap-3">
              <SocialLink href={profile.links.linkedin} label="LinkedIn">
                <LinkedinIcon className="h-4 w-4" /> LinkedIn
              </SocialLink>
              <SocialLink href={profile.links.github} label="GitHub">
                <GithubIcon className="h-4 w-4" /> GitHub
              </SocialLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function SocialLink({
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
      className="group inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-muted transition-colors hover:border-accent/40 hover:text-fg"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
    </a>
  );
}
