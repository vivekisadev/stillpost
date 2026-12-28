export const BRAND_NAME = "Stillpost";
export const DEFAULT_UNLOCK_AT = "2027-01-01T00:00:00+05:30";
export const DEFAULT_PROMPT = "Tell me one thing from our year";

export type PaperColor = "sky" | "cream" | "rose" | "sage";

export const PAPER_COLORS: Record<
  PaperColor,
  { label: string; hex: string; border: string; flap: string; pocket: string }
> = {
  sky: {
    label: "Dusty Blue",
    hex: "#A8BED1",
    border: "#8FA7BD",
    flap: "#B5C8D9",
    pocket: "#9DB5CA",
  },
  cream: {
    label: "Warm Butter",
    hex: "#E8D8A6",
    border: "#D1BF88",
    flap: "#EFE1B6",
    pocket: "#DFCD97",
  },
  rose: {
    label: "Blush Rose",
    hex: "#E8C3BE",
    border: "#D2A7A1",
    flap: "#EED0CC",
    pocket: "#E0B7B1",
  },
  sage: {
    label: "Sage",
    hex: "#B7C4AF",
    border: "#9EAD95",
    flap: "#C3CFBC",
    pocket: "#ACBBA3",
  },
};

export type CardTypeId =
  | "thank_you"
  | "memory"
  | "unsaid"
  | "changed"
  | "sorry"
  | "wish";

export const CARD_TYPES: {
  id: CardTypeId;
  label: string;
  opening: string;
  followUp: string;
}[] = [
  {
    id: "thank_you",
    label: "Thank you",
    opening: "Thank you for…",
    followUp: "Why did it matter?",
  },
  {
    id: "memory",
    label: "A memory",
    opening: "Remember when…",
    followUp: "Why does it stay with you?",
  },
  {
    id: "unsaid",
    label: "Something unsaid",
    opening: "I never told you…",
    followUp: "Why now?",
  },
  {
    id: "changed",
    label: "You changed",
    opening: "This year I watched you…",
    followUp: "What did you notice?",
  },
  {
    id: "sorry",
    label: "Sorry",
    opening: "I wish I had…",
    followUp: "What would you do differently?",
  },
  {
    id: "wish",
    label: "A wish",
    opening: "Next year I hope you…",
    followUp: "Why that, for them?",
  },
];

export type StampId =
  | "diya"
  | "chai"
  | "kite"
  | "boat"
  | "marigold"
  | "moon";

export const STAMPS: { id: StampId; label: string }[] = [
  { id: "marigold", label: "Oranges" },
  { id: "chai", label: "Songbird" },
  { id: "boat", label: "Sailboat" },
  { id: "diya", label: "Poppy" },
  { id: "kite", label: "Kite" },
  { id: "moon", label: "Night" },
];
