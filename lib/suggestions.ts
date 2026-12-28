export interface SuggestionGroup {
  category: string;
  lines: string[];
}

export const SUGGESTIONS: SuggestionGroup[] = [
  {
    category: "Gratitude",
    lines: [
      "You were so good to me on a day I didn't know how to ask for it.",
      "Being around you made my whole year lighter.",
      "You are a big reason I smiled this year.",
      "You checked on me when nobody else noticed.",
      "Thank you for staying on the call even when we had nothing to say.",
      "You made ordinary Tuesdays worth remembering.",
      "I never had to pretend around you.",
      "You believed in the version of me I had given up on.",
    ],
  },
  {
    category: "Memory",
    lines: [
      "I still laugh about that one day, and you know which one.",
      "The best part of my year had you sitting next to me.",
      "That walk we didn't plan is my favourite thing from this year.",
      "You turned a bad evening into a good story.",
    ],
  },
  {
    category: "Unsaid",
    lines: [
      "I don't say it, but I notice everything you do for me.",
      "I was proud of you and kept quiet about it.",
      "I missed you more than my messages showed.",
      "You matter to me more than our jokes let on.",
    ],
  },
  {
    category: "Growth",
    lines: [
      "You handled this year better than you give yourself credit for.",
      "You got braver. I saw it.",
      "You kept going on days you didn't want to.",
    ],
  },
  {
    category: "Sorry",
    lines: [
      "I was busy, and you deserved better than busy.",
      "I should have called. I'm calling it out now.",
      "I don't want to carry that silence into next year.",
    ],
  },
  {
    category: "Wishes",
    lines: [
      "I hope next year is as kind to you as you were to me.",
      "May you sleep well, laugh loudly and doubt yourself less.",
      "I hope something you've stopped hoping for finds you.",
      "Same us next year, with better photos.",
    ],
  },
  {
    category: "Hinglish",
    lines: [
      "Tere bina yeh saal boring hota.",
      "Jab sab busy the, tu tha. Thank you.",
      "Agle saal bhi aise hi pareshan karte rehna.",
      "Bola nahi kabhi, par tu bahut khaas hai.",
    ],
  },
];

export const ALL_SUGGESTION_LINES = SUGGESTIONS.flatMap((group) =>
  group.lines.map((line) => ({ category: group.category, line }))
);
