import { GlassCard } from "@/components/ui/GlassCard";

type StatCardProps = {
  value: string;
  label: string;
  caption?: string;
};

export function StatCard({ value, label, caption }: StatCardProps) {
  return (
    <GlassCard className="stat-card">
      <strong className="stat-card__value">{value}</strong>
      <span className="stat-card__label">{label}</span>
      {caption ? <p className="stat-card__caption">{caption}</p> : null}
    </GlassCard>
  );
}
