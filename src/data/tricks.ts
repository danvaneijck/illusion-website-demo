export interface Trick {
  name: string;
  category: "Kicks" | "Flips" | "Twists" | "Combos";
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  description: string;
}

export const tricks: Trick[] = [
  // Kicks
  {
    name: "Tornado Kick",
    category: "Kicks",
    difficulty: "Beginner",
    description: "A spinning kick where you rotate 360 degrees before striking with the inside or outside of your foot.",
  },
  {
    name: "540 Kick",
    category: "Kicks",
    difficulty: "Intermediate",
    description: "A jump spin kick covering 540 degrees of rotation, landing on the kicking leg.",
  },
  {
    name: "Hook Kick",
    category: "Kicks",
    difficulty: "Beginner",
    description: "A kick that travels in a hooking arc, striking with the heel from outside to inside.",
  },
  {
    name: "Cheat 720",
    category: "Kicks",
    difficulty: "Advanced",
    description: "A double-spinning aerial kick covering 720 degrees before landing.",
  },
  {
    name: "Wheel Kick",
    category: "Kicks",
    difficulty: "Beginner",
    description: "A basic roundhouse-style kick with full hip rotation and high targeting.",
  },

  // Flips
  {
    name: "Backflip",
    category: "Flips",
    difficulty: "Intermediate",
    description: "A backward somersault performed from a standing position, one of the foundational flips in tricking.",
  },
  {
    name: "Frontflip",
    category: "Flips",
    difficulty: "Intermediate",
    description: "A forward somersault from standing, requiring strong forward momentum and tuck.",
  },
  {
    name: "Gainer",
    category: "Flips",
    difficulty: "Advanced",
    description: "A backflip performed while moving forward, creating a dramatic visual effect.",
  },
  {
    name: "Webster",
    category: "Flips",
    difficulty: "Advanced",
    description: "A front flip performed off one leg from a stationary position, named after its creator.",
  },
  {
    name: "Aerial",
    category: "Flips",
    difficulty: "Intermediate",
    description: "A no-handed cartwheel. A side flip with the body staying in the frontal plane.",
  },

  // Twists
  {
    name: "B-Twist",
    category: "Twists",
    difficulty: "Intermediate",
    description: "A butterfly twist — a horizontal spinning movement with the body parallel to the ground.",
  },
  {
    name: "Cork",
    category: "Twists",
    difficulty: "Advanced",
    description: "An inverted twist, similar to a backflip with a 360-degree twist added.",
  },
  {
    name: "Full Twist",
    category: "Twists",
    difficulty: "Advanced",
    description: "A backflip with a complete 360-degree twist during the flip.",
  },
  {
    name: "Raiz",
    category: "Twists",
    difficulty: "Intermediate",
    description: "Similar to an aerial but with a twist, traveling along the ground in a spinning motion.",
  },
  {
    name: "Double Cork",
    category: "Twists",
    difficulty: "Expert",
    description: "Two corks performed in sequence without touching the ground — an elite-level trick.",
  },

  // Combos
  {
    name: "Tornado to Backflip",
    category: "Combos",
    difficulty: "Intermediate",
    description: "A tornado kick flowing directly into a backflip, combining kick and flip technique.",
  },
  {
    name: "540 to Cork",
    category: "Combos",
    difficulty: "Advanced",
    description: "A 540 kick transitioning into a cork, showcasing fluidity between kicks and twists.",
  },
  {
    name: "Aerial to B-Twist",
    category: "Combos",
    difficulty: "Advanced",
    description: "An aerial flowing into a butterfly twist, linking two acrobatic movements.",
  },
  {
    name: "Gainer to 540",
    category: "Combos",
    difficulty: "Expert",
    description: "A gainer flash transitioning into a 540 kick — a high-difficulty combination requiring power and control.",
  },
];
