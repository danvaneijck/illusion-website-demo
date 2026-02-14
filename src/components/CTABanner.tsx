import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="bg-gradient-to-r from-accent/10 via-accent/5 to-transparent py-16">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-bold uppercase tracking-wide text-foreground sm:text-4xl">
          Ready to Start Tricking?
        </h2>
        <p className="mt-4 text-lg text-muted">
          Join Illusion Tricking and learn from experienced instructors in Levin, NZ.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/classes"
            className="rounded-full bg-accent px-8 py-3 text-sm font-bold uppercase tracking-wide text-background transition-colors hover:bg-accent-hover"
          >
            View Classes
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-border px-8 py-3 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
