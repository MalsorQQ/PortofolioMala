"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FolderGit2, Layers3, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import type { SocialLink } from "@/data/portfolio";

type HeroProps = {
  profile: {
    name: string;
    role: string;
    headline: string;
    introduction: string;
    badges: readonly string[];
    trustPoints: readonly string[];
    valuePill: string;
    availability: string;
    stats: readonly { label: string; value: string }[];
  };
  socials: readonly SocialLink[];
};

export function Hero({ profile, socials }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="section hero-section" id="home">
      <div className="container hero">
        <Reveal className="hero__content">
          <span className="hero__eyebrow">
            <Sparkles size={14} />
            {profile.availability}
          </span>
          <p className="hero__kicker">{profile.role}</p>
          <h1 className="hero__title">{profile.name}</h1>
          <p className="hero__headline">{profile.headline}</p>
          <p className="hero__intro">{profile.introduction}</p>

          <div className="hero__actions">
            <Button href="#projects" size="lg">
              View Projects
              <ArrowRight size={16} />
            </Button>
            <Button href="#contact" size="lg" variant="secondary">
              Contact Me
            </Button>
          </div>

          <div className="hero__badges">
            {profile.badges.map((badge) => (
              <Tag key={badge}>{badge}</Tag>
            ))}
          </div>

          <div className="hero__trust">
            {profile.trustPoints.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </Reveal>

        <Reveal className="hero__visual" delay={0.08}>
          <div className="hero__glow" />
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
            className="hero__showcase"
            transition={{
              duration: 7.5,
              ease: "easeInOut",
              repeat: Number.POSITIVE_INFINITY
            }}
          >
            <ProjectPreview
              accent="#5db8ff"
              accentSecondary="#8a78ff"
              label="Premium frontend systems"
              points={["Responsive surfaces", "Motion with restraint", "Scalable components"]}
              title="Recruiter-facing portfolio"
            />

            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -12, 0] }}
              className="hero__floating hero__floating--github"
              transition={{
                delay: 0.4,
                duration: 6.2,
                ease: "easeInOut",
                repeat: Number.POSITIVE_INFINITY
              }}
            >
              <GlassCard className="hero-card">
                <div className="hero-card__icon">
                  <FolderGit2 size={16} />
                </div>
                <div>
                  <span>GitHub presence</span>
                  <strong>{socials.find((item) => item.label === "GitHub")?.value}</strong>
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, 12, 0] }}
              className="hero__floating hero__floating--stats"
              transition={{
                delay: 0.7,
                duration: 5.8,
                ease: "easeInOut",
                repeat: Number.POSITIVE_INFINITY
              }}
            >
              <GlassCard className="hero-card hero-card--stacked">
                {profile.stats.map((stat) => (
                  <div key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </GlassCard>
            </motion.div>

            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
              className="hero__floating hero__floating--system"
              transition={{
                delay: 1,
                duration: 6.6,
                ease: "easeInOut",
                repeat: Number.POSITIVE_INFINITY
              }}
            >
              <GlassCard className="hero-card">
                <div className="hero-card__icon">
                  <Layers3 size={16} />
                </div>
                <div>
                  <span>UI direction</span>
                  <strong>{profile.valuePill}</strong>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
