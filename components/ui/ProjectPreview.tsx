type ProjectPreviewProps = {
  title: string;
  label: string;
  points: string[];
  accent: string;
  accentSecondary: string;
  compact?: boolean;
};

export function ProjectPreview({
  title,
  label,
  points,
  accent,
  accentSecondary,
  compact = false
}: ProjectPreviewProps) {
  return (
    <div
      className={`preview ${compact ? "preview--compact" : ""}`}
      style={
        {
          ["--preview-accent" as "--preview-accent"]: accent,
          ["--preview-accent-secondary" as "--preview-accent-secondary"]:
            accentSecondary
        } as CSSProperties
      }
    >
      <div className="preview__frame">
        <div className="preview__toolbar">
          <span />
          <span />
          <span />
        </div>
        <div className="preview__hero-row">
          <div className="preview__headline">
            <p>{label}</p>
            <strong>{title}</strong>
          </div>
          <div className="preview__mini-card">
            <span>UI Score</span>
            <strong>98/100</strong>
          </div>
        </div>
        <div className="preview__body">
          <div className="preview__panel preview__panel--large" />
          <div className="preview__stack">
            <div className="preview__panel preview__panel--small" />
            <div className="preview__panel preview__panel--small" />
          </div>
        </div>
      </div>
      <div className="preview__chips">
        {points.map((point) => (
          <span key={point}>{point}</span>
        ))}
      </div>
    </div>
  );
}
import type { CSSProperties } from "react";
