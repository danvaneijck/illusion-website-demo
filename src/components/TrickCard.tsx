import type { Trick } from "@/data/tricks";

const difficultyColors: Record<Trick["difficulty"], string> = {
  Beginner: "bg-green-500/10 text-green-400",
  Intermediate: "bg-yellow-500/10 text-yellow-400",
  Advanced: "bg-orange-500/10 text-orange-400",
  Expert: "bg-red-500/10 text-red-400",
};

export default function TrickCard({ trick }: { trick: Trick }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 transition-all hover:border-accent/30">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-bold text-foreground">{trick.name}</h3>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${difficultyColors[trick.difficulty]}`}
        >
          {trick.difficulty}
        </span>
      </div>
      <span className="mt-1 inline-block text-xs font-medium uppercase tracking-wide text-accent">
        {trick.category}
      </span>
      <p className="mt-3 text-sm leading-relaxed text-muted">{trick.description}</p>
    </div>
  );
}
