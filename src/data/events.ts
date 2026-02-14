export interface Event {
  name: string;
  date: string;
  location: string;
  description: string;
  type: "gathering" | "competition" | "workshop" | "showcase";
}

export const upcomingEvents: Event[] = [
  {
    name: "Open Mat Session",
    date: "2026-03-15",
    location: "Levin Community Centre, Levin",
    description: "Free open mat session for all skill levels. Come try tricking in a supportive environment with experienced practitioners.",
    type: "gathering",
  },
  {
    name: "Illusion Tricking Showcase",
    date: "2026-04-12",
    location: "Levin Memorial Hall, Levin",
    description: "Watch our members perform their best tricks and combos. A great introduction to the world of tricking.",
    type: "showcase",
  },
  {
    name: "Flips & Kicks Workshop",
    date: "2026-05-03",
    location: "Levin Community Centre, Levin",
    description: "Intensive workshop focusing on fundamental flips and kicks. Suitable for beginners and intermediate trickers.",
    type: "workshop",
  },
];

export const pastEvents: Event[] = [
  {
    name: "Summer Jam 2025",
    date: "2025-12-14",
    location: "Levin Community Centre, Levin",
    description: "Our annual summer gathering where trickers from around the region came together to session, battle, and progress.",
    type: "gathering",
  },
  {
    name: "Beginner Workshop Series",
    date: "2025-11-01",
    location: "Levin Community Centre, Levin",
    description: "A 4-week beginner workshop covering the fundamentals of tricking — from basic kicks to your first flip.",
    type: "workshop",
  },
];
