import type { Event } from "@/data/events";

const typeColors: Record<Event["type"], string> = {
  gathering: "bg-blue-500/10 text-blue-400",
  competition: "bg-red-500/10 text-red-400",
  workshop: "bg-green-500/10 text-green-400",
  showcase: "bg-purple-500/10 text-purple-400",
};

export default function EventCard({ event }: { event: Event }) {
  const date = new Date(event.date);
  const formatted = date.toLocaleDateString("en-NZ", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 transition-all hover:border-accent/30">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-foreground">{event.name}</h3>
          <p className="mt-1 text-sm text-accent">{formatted}</p>
        </div>
        <span
          className={`shrink-0 self-start rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${typeColors[event.type]}`}
        >
          {event.type}
        </span>
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
        </svg>
        {event.location}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{event.description}</p>
    </div>
  );
}
