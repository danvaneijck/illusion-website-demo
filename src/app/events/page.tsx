import type { Metadata } from "next";
import { upcomingEvents, pastEvents } from "@/data/events";
import EventCard from "@/components/EventCard";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming tricking events, workshops, and gatherings from Illusion Tricking in Levin, NZ.",
};

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-20">
      {/* Page Header */}
      <h1 className="text-4xl font-bold uppercase tracking-wide text-foreground sm:text-5xl">
        <span className="text-accent">Events</span>
      </h1>
      <div className="mt-2 h-1 w-16 bg-accent" />
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Stay up to date with upcoming tricking events, workshops, and community
        gatherings.
      </p>

      {/* Upcoming Events */}
      <section className="mt-12">
        <h2 className="mb-8 text-2xl font-bold uppercase tracking-wide text-foreground">
          Upcoming Events
        </h2>
        {upcomingEvents.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface p-8 text-center">
            <p className="text-muted">
              No upcoming events at the moment. Follow us on{" "}
              <a
                href="https://instagram.com/illusiontricking"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent hover:underline"
              >
                Instagram
              </a>{" "}
              for updates.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <EventCard key={event.name} event={event} />
            ))}
          </div>
        )}
      </section>

      {/* Past Events */}
      <section className="mt-16">
        <h2 className="mb-8 text-2xl font-bold uppercase tracking-wide text-foreground">
          Past Events
        </h2>
        <div className="space-y-4 opacity-70">
          {pastEvents.map((event) => (
            <EventCard key={event.name} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
