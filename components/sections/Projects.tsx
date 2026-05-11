import type { CSSProperties } from "react";

import { ArrowUpRight, FolderGit2 } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/data/portfolio";

type ProjectsProps = {
  projects: readonly Project[];
};

export function Projects({ projects }: ProjectsProps) {
  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal>
          <SectionHeading
            description="A focused selection of interface work that balances product thinking, implementation quality, and polished visual execution."
            eyebrow="Featured Projects"
            title="Frontend work designed to look shipped and feel trustworthy."
          />
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal delay={index * 0.08} key={project.title}>
              <GlassCard
                accent={project.accent}
                className="project-card"
                style={
                  {
                    ["--project-accent-secondary" as "--project-accent-secondary"]:
                      project.accentSecondary
                  } as CSSProperties
                }
              >
                <div className="project-card__preview">
                  <ProjectPreview
                    accent={project.accent}
                    accentSecondary={project.accentSecondary}
                    compact
                    label={project.previewLabel}
                    points={project.previewPoints}
                    title={project.title}
                  />
                </div>

                <div className="project-card__body">
                  <div className="project-card__topline">
                    <span className="project-card__status">{project.status}</span>
                    <span className="project-card__highlight">{project.highlight}</span>
                  </div>

                  <div className="project-card__heading">
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                  </div>

                  <div className="project-card__tags">
                    {project.stack.map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </div>

                  <div className="project-card__actions">
                    <Button href={project.liveDemo}>
                      Live Demo
                      <ArrowUpRight size={16} />
                    </Button>
                    <Button href={project.github} variant="ghost">
                      GitHub
                      <FolderGit2 size={16} />
                    </Button>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
