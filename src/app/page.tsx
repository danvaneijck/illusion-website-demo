import Hero from "@/components/Hero";
import FeatureCard from "@/components/FeatureCard";
import InstructorCard from "@/components/InstructorCard";
import CTABanner from "@/components/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />

      {/* What is Tricking */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h2 className="text-3xl font-bold uppercase tracking-wide text-foreground sm:text-4xl">
          What is Tricking?
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          Tricking is a dynamic movement discipline that blends martial arts kicks,
          gymnastics flips, and breakdancing-style ground moves into fluid, creative
          combinations. It&apos;s about self-expression, pushing your limits, and having
          fun while building incredible athleticism.
        </p>
      </section>

      {/* What We Offer */}
      <section className="mx-auto max-w-7xl px-4 pb-20">
        <h2 className="mb-12 text-center text-3xl font-bold uppercase tracking-wide text-foreground sm:text-4xl">
          What We Offer
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            title="Classes"
            description="Structured sessions for all skill levels — from complete beginners to advanced trickers."
            href="/classes"
            icon={
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
              </svg>
            }
          />
          <FeatureCard
            title="Tricktionary"
            description="Browse our reference guide of tricks — from basic kicks to advanced twists and combos."
            href="/tricktionary"
            icon={
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
              </svg>
            }
          />
          <FeatureCard
            title="Events"
            description="Jams, showcases, workshops, and more — connect with the tricking community."
            href="/events"
            icon={
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
              </svg>
            }
          />
          <FeatureCard
            title="Merch"
            description="Rep the Illusion Tricking crew with our branded clothing and accessories."
            href="/shop"
            icon={
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
            }
          />
        </div>
      </section>

      {/* Instructors */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold uppercase tracking-wide text-foreground sm:text-4xl">
            Meet the Instructors
          </h2>
          <div className="grid gap-8 sm:grid-cols-2">
            <InstructorCard
              name="Aaron Van Eijck"
              role="Instructor & Co-Founder"
              bio="Aaron brings years of tricking experience and a passion for teaching. His focus on progressive skill-building helps students of all levels achieve their goals."
            />
            <InstructorCard
              name="Allegra Hunt"
              role="Instructor & Co-Founder"
              bio="Allegra combines technical precision with creative flow. She is dedicated to making tricking accessible and empowering for everyone who walks through the door."
            />
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
