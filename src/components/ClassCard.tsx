interface ClassCardProps {
  title: string;
  level: string;
  description: string;
  details: string[];
}

export default function ClassCard({ title, level, description, details }: ClassCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent">
        {level}
      </span>
      <h3 className="mt-4 text-xl font-bold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      <ul className="mt-4 space-y-2">
        {details.map((detail, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-muted">
            <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
            </svg>
            {detail}
          </li>
        ))}
      </ul>
    </div>
  );
}
