interface InstructorCardProps {
  name: string;
  role: string;
  bio: string;
}

export default function InstructorCard({ name, role, bio }: InstructorCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 text-center">
      {/* Photo placeholder */}
      <div className="mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-accent/20 to-accent/5">
        <svg className="h-16 w-16 text-accent/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-foreground">{name}</h3>
      <p className="mt-1 text-sm font-medium uppercase tracking-wide text-accent">{role}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{bio}</p>
    </div>
  );
}
