import type { Metadata } from "next";
import InstructorCard from "@/components/InstructorCard";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Illusion Tricking — a tricking club in Levin, New Zealand founded by Aaron Van Eijck and Allegra Hunt.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-20">
      {/* Page Header */}
      <h1 className="text-4xl font-bold uppercase tracking-wide text-foreground sm:text-5xl">
        About <span className="text-accent">Us</span>
      </h1>
      <div className="mt-2 h-1 w-16 bg-accent" />

      {/* Mission */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold uppercase tracking-wide text-foreground">
          Our Mission
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Illusion Tricking exists to grow the art of tricking in the Horowhenua
          region. We believe that tricking is for everyone — regardless of age,
          background, or fitness level. Our goal is to create a welcoming,
          supportive environment where people can challenge themselves, build
          confidence, and have fun moving their bodies in extraordinary ways.
        </p>
      </section>

      {/* What is Tricking */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold uppercase tracking-wide text-foreground">
          What is Tricking?
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Tricking is a movement discipline that draws from martial arts,
          gymnastics, breakdancing, and freestyle acrobatics. Practitioners
          (&quot;trickers&quot;) combine kicks, flips, and twists into creative,
          flowing sequences called combos. Unlike traditional martial arts or
          gymnastics, tricking has no rigid rules or forms — it&apos;s all about
          personal expression and pushing your own boundaries.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          The tricking community is global and tight-knit, connected through
          social media, gatherings (called &quot;jams&quot;), and a shared love
          of movement. From backyard sessions to professional showcases, tricking
          is a discipline that meets you where you are and inspires you to keep
          progressing.
        </p>
      </section>

      {/* Location */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold uppercase tracking-wide text-foreground">
          Where We Are
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          We&apos;re based in <strong className="text-foreground">Levin</strong>,
          in the Horowhenua district of New Zealand&apos;s lower North Island.
          Our sessions are held at local community venues that provide safe,
          suitable spaces for flipping, kicking, and everything in between.
        </p>
      </section>

      {/* Instructors */}
      <section className="mt-16">
        <h2 className="mb-8 text-2xl font-bold uppercase tracking-wide text-foreground">
          The Instructors
        </h2>
        <div className="grid gap-8 sm:grid-cols-2">
          <InstructorCard
            name="Aaron Van Eijck"
            role="Instructor & Co-Founder"
            bio="Aaron has been involved in tricking for many years, developing strong technical skills across kicks, flips, and twists. He is passionate about helping others discover the sport and takes a methodical approach to skill progression, ensuring students build a solid foundation before advancing."
          />
          <InstructorCard
            name="Allegra Hunt"
            role="Instructor & Co-Founder"
            bio="Allegra brings creativity, energy, and precision to her teaching. With a background in movement arts, she focuses on flow, body awareness, and making tricking accessible to newcomers. Her sessions are known for being encouraging and inclusive."
          />
        </div>
      </section>

      {/* Values */}
      <section className="mt-16">
        <h2 className="mb-8 text-2xl font-bold uppercase tracking-wide text-foreground">
          Our Values
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {[
            {
              title: "Inclusivity",
              text: "Everyone is welcome, regardless of experience or background.",
            },
            {
              title: "Progression",
              text: "We focus on steady, sustainable skill development at every level.",
            },
            {
              title: "Community",
              text: "Tricking is better together. We support and encourage each other.",
            },
            {
              title: "Creativity",
              text: "Express yourself through movement. There is no single right way to trick.",
            },
          ].map((value) => (
            <div
              key={value.title}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <h3 className="text-lg font-bold text-accent">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{value.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
