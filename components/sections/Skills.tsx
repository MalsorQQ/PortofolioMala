import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SkillGroup } from "@/data/portfolio";

type SkillsProps = {
  groups: readonly SkillGroup[];
};

export function Skills({ groups }: SkillsProps) {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <SectionHeading
            description="Grouped by how I think about delivery: foundations, frameworks, styling, tooling, and the backend knowledge that supports frontend decisions."
            eyebrow="Skills / Toolbox"
            title="A practical frontend stack built around product quality and system thinking."
          />
        </Reveal>

        <div className="skills-grid">
          {groups.map((group, index) => (
            <Reveal delay={index * 0.06} key={group.title}>
              <GlassCard className="skill-card">
                <div className="skill-card__header">
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>

                <div className="skill-card__list">
                  {group.items.map((item) => (
                    <div className="skill-card__item" key={item.name}>
                      <div className="skill-card__meta">
                        <span>{item.name}</span>
                        <strong>{item.level}%</strong>
                      </div>
                      <div className="skill-card__track">
                        <span
                          className="skill-card__fill"
                          style={{ width: `${item.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
