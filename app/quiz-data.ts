export type PersonalityKey =
  | "boldExplorer"
  | "smoothOperator"
  | "cozyClassic"
  | "wildCard";

export type Personality = {
  key: PersonalityKey;
  name: string;
  shortLabel: string;
  description: string;
  coffeeNames: string[];
  coffeeDescription: string;
  image: string;
  vibe: string;
};

export type Question = {
  prompt: string;
  answers: Array<{
    text: string;
    personality: PersonalityKey;
  }>;
};

export const personalities: Record<PersonalityKey, Personality> = {
  boldExplorer: {
    key: "boldExplorer",
    name: "Bold Explorer",
    shortLabel: "Bold Explorer",
    description:
      "You like your coffee with conviction. Big flavor, real intensity, and zero apology. You want something that feels decisive and memorable the moment it hits the cup.",
    coffeeNames: ["Double Down", "Midnight Summit"],
    coffeeDescription:
      "Your NovaBrew match is a high-impact pairing: Double Down for espresso-energy confidence and Midnight Summit for smoky, dark-roast depth.",
    image: "/personality-bold-explorer.svg",
    vibe: "Intense, confident, high-impact",
  },
  smoothOperator: {
    key: "smoothOperator",
    name: "Smooth Operator",
    shortLabel: "Smooth Operator",
    description:
      "You gravitate toward balance, polish, and consistency. You want a cup that feels refined and easy to trust, with just enough personality to keep it interesting.",
    coffeeNames: ["Sunrise Blend"],
    coffeeDescription:
      "Your NovaBrew match is Sunrise Blend, a balanced Colombian profile with caramel-and-chocolate warmth that always lands smoothly.",
    image: "/personality-smooth-operator.svg",
    vibe: "Balanced, polished, reliable",
  },
  cozyClassic: {
    key: "cozyClassic",
    name: "Cozy Classic",
    shortLabel: "Cozy Classic",
    description:
      "Coffee is comfort, ritual, and softness for you. You want something warm, familiar, and easy to settle into, like your favorite sweater in cup form.",
    coffeeNames: ["Sunday Paper"],
    coffeeDescription:
      "Your NovaBrew match is Sunday Paper, a hazelnut-and-vanilla comfort blend designed for slow mornings and low-stress rituals.",
    image: "/personality-cozy-classic.svg",
    vibe: "Warm, ritual-driven, familiar",
  },
  wildCard: {
    key: "wildCard",
    name: "Wild Card",
    shortLabel: "Wild Card",
    description:
      "You are here for surprise, novelty, and the thrill of discovery. You want coffee that feels like a conversation starter, not a routine refill.",
    coffeeNames: ["Off the Map", "Wildflower"],
    coffeeDescription:
      "Your NovaBrew match blends discovery and brightness: Off the Map for experimental energy and Wildflower for floral, fruit-forward lift.",
    image: "/personality-wild-card.svg",
    vibe: "Curious, playful, unexpected",
  },
};

export const questions: Question[] = [
  {
    prompt: "Pick a movie night vibe.",
    answers: [
      {
        text: "A tense thriller with sharp dialogue and zero wasted scenes.",
        personality: "boldExplorer",
      },
      {
        text: "A polished crowd-pleaser that everyone ends up loving.",
        personality: "smoothOperator",
      },
      {
        text: "A cozy comfort movie you have seen five times already.",
        personality: "cozyClassic",
      },
      {
        text: 'An offbeat indie film that makes you say, "Wait, that was actually brilliant."',
        personality: "wildCard",
      },
    ],
  },
  {
    prompt: "Which vacation sounds best?",
    answers: [
      {
        text: "A fast-paced city where every stop feels intense and memorable.",
        personality: "boldExplorer",
      },
      {
        text: "A beautifully planned resort with great food and no bad surprises.",
        personality: "smoothOperator",
      },
      {
        text: "A quiet cabin with blankets, books, and absolutely nowhere to be.",
        personality: "cozyClassic",
      },
      {
        text: "A spontaneous trip to somewhere most people cannot find on a map.",
        personality: "wildCard",
      },
    ],
  },
  {
    prompt: "Your ideal weekend soundtrack is:",
    answers: [
      {
        text: "Something bold and high-energy that makes you feel unstoppable.",
        personality: "boldExplorer",
      },
      {
        text: "A playlist with smooth, familiar favorites and zero skips.",
        personality: "smoothOperator",
      },
      {
        text: "Acoustic, mellow, and a little nostalgic.",
        personality: "cozyClassic",
      },
      {
        text: "A strange but amazing mix you discovered before everyone else.",
        personality: "wildCard",
      },
    ],
  },
  {
    prompt: "Pick the kind of main character you usually root for.",
    answers: [
      {
        text: "The fearless one who charges straight into the hard thing.",
        personality: "boldExplorer",
      },
      {
        text: "The calm, capable one who always has it together.",
        personality: "smoothOperator",
      },
      {
        text: "The warm-hearted one who makes everyone feel at home.",
        personality: "cozyClassic",
      },
      {
        text: "The wildcard genius who does everything their own way.",
        personality: "wildCard",
      },
    ],
  },
  {
    prompt: "If your personality were a fashion choice, what would it be?",
    answers: [
      {
        text: "A sharp black jacket that makes a statement.",
        personality: "boldExplorer",
      },
      {
        text: "Clean, timeless pieces that always work.",
        personality: "smoothOperator",
      },
      {
        text: "Oversized sweaters and something soft enough to nap in.",
        personality: "cozyClassic",
      },
      {
        text: 'A look that makes people ask, "Wait, where did you get that?"',
        personality: "wildCard",
      },
    ],
  },
  {
    prompt: "Which social role sounds most like you?",
    answers: [
      {
        text: "The one who confidently picks the place and sets the tone.",
        personality: "boldExplorer",
      },
      {
        text: "The one everyone trusts to make a solid choice.",
        personality: "smoothOperator",
      },
      {
        text: "The one who brings warmth, comfort, and the good snacks.",
        personality: "cozyClassic",
      },
      {
        text: "The one who introduces the group to something new and unexpectedly great.",
        personality: "wildCard",
      },
    ],
  },
];

export const tieBreakOrder: PersonalityKey[] = [
  "boldExplorer",
  "smoothOperator",
  "cozyClassic",
  "wildCard",
];
