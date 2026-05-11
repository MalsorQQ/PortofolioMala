import { FolderGit2, Sparkles, Star } from "lucide-react";

import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type GitHubPanelProps = {
  developerPanel: {
    username: string;
    tagline: string;
    pinned: readonly {
      name: string;
      summary: string;
      stars: string;
      tech: string;
    }[];
    notes: readonly string[];
    current: readonly string[];
  };
  contributionLevels: readonly number[][];
};

export function GitHubPanel({
  developerPanel,
  contributionLevels
}: GitHubPanelProps) {
  return (
    <section className="section" id="developer-panel">
      <div className="container">
        <Reveal>
          <SectionHeading
            description="A designed developer credibility panel inspired by README layouts, contribution charts, and architecture notes."
            eyebrow="GitHub / Developer Panel"
            title="Signals that reinforce code quality, consistency, and active product thinking."
          />
        </Reveal>

        <div className="developer-grid">
          <Reveal>
            <GlassCard className="developer-panel">
              <div className="developer-panel__header">
                <div className="developer-panel__identity">
                  <div className="developer-panel__icon">
                    <FolderGit2 size={18} />
                  </div>
                  <div>
                    <strong>{developerPanel.username}</strong>
                    <p>{developerPanel.tagline}</p>
                  </div>
                </div>
                <span className="developer-panel__badge">README-inspired panel</span>
              </div>

              <div className="developer-panel__graph">
                <div className="developer-panel__graph-header">
                  <span>Contribution rhythm</span>
                  <small>Last 18 weeks</small>
                </div>
                <div className="developer-panel__cells" aria-hidden="true">
                  {contributionLevels.map((row, rowIndex) =>
                    row.map((level, columnIndex) => (
                      <span
                        className={`developer-panel__cell developer-panel__cell--${level}`}
                        key={`${rowIndex}-${columnIndex}`}
                      />
                    ))
                  )}
                </div>
              </div>

              <div className="developer-panel__notes">
                <div className="developer-panel__markdown">
                  <span># Architecture notes</span>
                  {developerPanel.notes.map((note) => (
                    <p key={note}>- {note}</p>
                  ))}
                </div>

                <div className="developer-panel__current">
                  <span>Currently building</span>
                  {developerPanel.current.map((item) => (
                    <div key={item}>
                      <Sparkles size={14} />
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="developer-sidebar">
              <GlassCard className="developer-sidebar__card">
                <h3>Pinned Repositories</h3>
                <div className="developer-sidebar__repos">
                  {developerPanel.pinned.map((repo) => (
                    <article className="repo-card" key={repo.name}>
                      <div className="repo-card__top">
                        <strong>{repo.name}</strong>
                        <span>
                          <Star size={14} />
                          {repo.stars}
                        </span>
                      </div>
                      <p>{repo.summary}</p>
                      <small>{repo.tech}</small>
                    </article>
                  ))}
                </div>
              </GlassCard>

              <GlassCard className="developer-sidebar__card">
                <h3>Stack Summary</h3>
                <div className="developer-sidebar__stack">
                  <span>Design Systems</span>
                  <span>Next.js</span>
                  <span>React</span>
                  <span>TypeScript</span>
                  <span>Performance</span>
                  <span>Accessibility</span>
                </div>
              </GlassCard>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
