export interface Stat {
  label: string;
  // Numeric target the counter animates to. PLACEHOLDER — replace with real data.
  value: number;
  suffix: string;
}

// TODO: Replace all placeholder values below with real, verifiable numbers
// once you have actual analytics (real download counts, real user counts,
// real resource counts, real satisfaction data from an actual survey).
// Do not ship placeholder numbers to production as if they were real stats.
export const stats: Stat[] = [
  {
    label: "Downloads",
    value: 0, // TODO: replace with real download count
    suffix: "+",
  },
  {
    label: "Players",
    value: 0, // TODO: replace with real player/user count
    suffix: "+",
  },
  {
    label: "Resources",
    value: 0, // TODO: replace with real resource count
    suffix: "+",
  },
  {
    label: "Satisfaction",
    value: 0, // TODO: replace with real satisfaction metric (e.g. from surveys/reviews)
    suffix: "%",
  },
];
