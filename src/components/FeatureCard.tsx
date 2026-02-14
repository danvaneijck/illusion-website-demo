import Link from "next/link";

interface FeatureCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}

export default function FeatureCard({ title, description, href, icon }: FeatureCardProps) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-border bg-surface p-6 transition-all hover:border-accent/50 hover:shadow-lg hover:shadow-accent-glow"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-bold uppercase tracking-wide text-foreground">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-muted">{description}</p>
    </Link>
  );
}
