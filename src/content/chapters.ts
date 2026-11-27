export const CHAPTERS = [
  { id: 1, label: "Le constat", range: [2, 4] },
  { id: 2, label: "Client idéal", range: [5, 6] },
  { id: 3, label: "L’offre", range: [7, 9] },
  { id: 4, label: "Landing page", range: [10, 11] },
  { id: 5, label: "Attention", range: [12, 16] },
  { id: 6, label: "Conversion", range: [17, 23] },
  { id: 7, label: "Pilotage", range: [24, 27] },
] as const;

export const chapterOf = (slideNumber: number) =>
  CHAPTERS.find((c) => slideNumber >= c.range[0] && slideNumber <= c.range[1]) ?? CHAPTERS[0];
