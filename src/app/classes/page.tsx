import type { Metadata } from "next";
import Link from "next/link";
import ClassCard from "@/components/ClassCard";
import ScheduleTable from "@/components/ScheduleTable";

export const metadata: Metadata = {
  title: "Classes",
  description:
    "Join tricking classes at Illusion Tricking in Levin, NZ. Sessions for beginners through advanced — learn kicks, flips, and combos.",
};

export default function ClassesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-20">
      {/* Page Header */}
      <h1 className="text-4xl font-bold uppercase tracking-wide text-foreground sm:text-5xl">
        <span className="text-accent">Classes</span>
      </h1>
      <div className="mt-2 h-1 w-16 bg-accent" />
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        We run regular tricking sessions in Levin for all skill levels. Whether
        you&apos;re throwing your first tornado kick or working on double corks,
        there&apos;s a spot for you.
      </p>

      {/* Class Cards */}
      <section className="mt-12">
        <h2 className="mb-8 text-2xl font-bold uppercase tracking-wide text-foreground">
          Our Classes
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ClassCard
            title="Beginner Foundations"
            level="Beginner"
            description="Learn the fundamentals of tricking in a supportive environment. No experience needed."
            details={[
              "Basic kicks (tornado, hook, wheel)",
              "Cartwheel and handstand progressions",
              "Rolls and safe landing technique",
              "Body awareness and conditioning",
            ]}
          />
          <ClassCard
            title="All Levels Session"
            level="All Levels"
            description="Mixed-level training where everyone works at their own pace with instructor guidance."
            details={[
              "Personalised skill progression",
              "Combo building and flow",
              "Peer learning and support",
              "Open floor time for practice",
            ]}
          />
          <ClassCard
            title="Advanced Lab"
            level="Advanced"
            description="Push your limits with advanced techniques, complex combos, and creative expression."
            details={[
              "Advanced twists and multi-rotational tricks",
              "Complex combo creation",
              "Competition and showcase prep",
              "Video analysis and feedback",
            ]}
          />
        </div>
      </section>

      {/* Schedule */}
      <section className="mt-16">
        <h2 className="mb-8 text-2xl font-bold uppercase tracking-wide text-foreground">
          Weekly Schedule
        </h2>
        <ScheduleTable />
      </section>

      {/* Pricing */}
      <section className="mt-16">
        <h2 className="mb-8 text-2xl font-bold uppercase tracking-wide text-foreground">
          Pricing
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-surface p-6 text-center">
            <p className="text-sm font-medium uppercase tracking-wide text-muted">Casual</p>
            <p className="mt-2 text-4xl font-bold text-foreground">$15</p>
            <p className="mt-1 text-sm text-muted">per session</p>
          </div>
          <div className="rounded-2xl border border-accent/50 bg-surface p-6 text-center shadow-lg shadow-accent-glow">
            <p className="text-sm font-medium uppercase tracking-wide text-accent">Weekly Pass</p>
            <p className="mt-2 text-4xl font-bold text-foreground">$35</p>
            <p className="mt-1 text-sm text-muted">unlimited sessions / week</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6 text-center">
            <p className="text-sm font-medium uppercase tracking-wide text-muted">Monthly</p>
            <p className="mt-2 text-4xl font-bold text-foreground">$120</p>
            <p className="mt-1 text-sm text-muted">unlimited sessions / month</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted">
          * Prices are in NZD and are placeholder estimates. Contact us for current pricing.
        </p>
      </section>

      {/* How to Join */}
      <section className="mt-16">
        <h2 className="mb-6 text-2xl font-bold uppercase tracking-wide text-foreground">
          How to Join
        </h2>
        <div className="rounded-2xl border border-border bg-surface p-6">
          <ol className="list-inside list-decimal space-y-3 text-muted">
            <li>Get in touch via our <Link href="/contact" className="font-medium text-accent hover:underline">contact page</Link> or message us on <a href="https://instagram.com/illusiontricking" target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">Instagram</a>.</li>
            <li>Let us know your experience level and which classes interest you.</li>
            <li>Come along to your first session — no commitment required, just give it a try!</li>
            <li>If you love it (and we think you will), sign up for regular sessions.</li>
          </ol>
        </div>
      </section>
    </div>
  );
}
