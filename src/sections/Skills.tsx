import { skillGroups, type SkillGroup } from "@/data/skills";
import { Container, SectionHeading } from "@/components/ui";
import { RevealGroup, RevealItem } from "@/components/Reveal";
import { useSpotlight } from "@/hooks/useSpotlight";

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          label="skills"
          title="Organized by capability"
          description="What I actually build with — grouped by engineering capability, not rated on a bar."
        />

        <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <RevealItem key={group.title}>
              <SkillCard group={group} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}

function SkillCard({ group }: { group: SkillGroup }) {
  const sp = useSpotlight<HTMLDivElement>();
  return (
    <div ref={sp.ref} onMouseMove={sp.onMouseMove} className="card spotlight h-full p-6">
      <h3 className="font-display text-base font-semibold tracking-tight">{group.title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {group.skills.map((s) => (
          <span
            key={s}
            className="rounded-md border border-border bg-surface-2/50 px-2.5 py-1 text-[13px] text-fg/85"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
