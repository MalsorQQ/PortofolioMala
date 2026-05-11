import { Gauge, MapPin, ShieldCheck, Sparkles } from "lucide-react";

import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SocialLink } from "@/data/portfolio";

type AboutProps = {
  profile: {
    initials: string;
    bio: string;
    focus: string;
    location: string;
    availability: string;
    stats: readonly { label: string; value: string }[];
  };
  about: {
    bullets: readonly string[];
    timeline: readonly string[];
    principles: readonly string[];
  };
  socials: readonly SocialLink[];
};

export function About({ profile, about, socials }: AboutProps) {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal>
          <SectionHeading
            description="A concise snapshot of how I work, what I focus on, and why product teams trust me with interface-heavy work."
            eyebrow="About Me"
            title="A frontend partner who cares about product clarity and the final layer of polish."
          />
        </Reveal>

        <div className="about-grid">
          <Reveal>
            <GlassCard className="about-card about-card--profile">
              <div className="avatar-card">
                <div className="avatar-card__orb" />
                <div className="avatar-card__initials">{profile.initials}</div>
                <div className="avatar-card__meta">
                  <strong>Malsor Qelaj</strong>
                  <span>Frontend Developer & UI Engineer</span>
                </div>
              </div>

              <div className="about-card__stat-grid">
                {profile.stats.map((stat) => (
                  <div className="about-card__stat" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="about-card__info">
                <div>
                  <MapPin size={16} />
                  <span>{profile.location}</span>
                </div>
                <div>
                  <Sparkles size={16} />
                  <span>{profile.availability}</span>
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.06}>
            <GlassCard className="about-card">
              <h3>Short Bio</h3>
              <p>{profile.bio}</p>

              <div className="about-list">
                {about.bullets.map((item) => (
                  <div className="about-list__item" key={item}>
                    <ShieldCheck size={16} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.12}>
            <GlassCard className="about-card">
              <h3>Current Focus</h3>
              <p>{profile.focus}</p>

              <div className="about-timeline">
                {about.timeline.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="about-principles">
                {about.principles.map((item) => (
                  <div className="about-principles__item" key={item}>
                    <Gauge size={16} />
                    <p>{item}</p>
                  </div>
                ))}
              </div>

              <div className="about-socials">
                {socials.map((social) => (
                  <a key={social.label} href={social.href}>
                    {social.label}
                  </a>
                ))}
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
