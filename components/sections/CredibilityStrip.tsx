import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";

type CredibilityStripProps = {
  credibility: {
    stats: readonly { label: string; value: string }[];
    badges: readonly string[];
  };
};

export function CredibilityStrip({ credibility }: CredibilityStripProps) {
  return (
    <section className="section section--compact" id="credibility">
      <div className="container">
        <Reveal>
          <GlassCard className="credibility-strip">
            <div className="credibility-strip__stats">
              {credibility.stats.map((stat) => (
                <div className="credibility-strip__stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="credibility-strip__badges">
              {credibility.badges.map((badge) => (
                <span key={badge}>{badge}</span>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
