import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-accent-glow)_0%,_transparent_70%)] opacity-40" />

      <div className="relative z-10 px-4 text-center">
        <h1 className="text-5xl font-black uppercase tracking-widest text-foreground sm:text-7xl lg:text-8xl">
          Illusion
          <br />
          <span className="text-accent">Tricking</span>
        </h1>
        <p className="mt-4 text-lg font-medium tracking-wider text-muted sm:text-xl">
          Kicks. Flips. Flow.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/classes"
            className="rounded-full bg-accent px-8 py-3 text-sm font-bold uppercase tracking-wide text-background transition-colors hover:bg-accent-hover"
          >
            View Classes
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-border px-8 py-3 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
