export const CHAPTERS = [
  { id: 1, label: "Le constat", range: [1, 3] },
  { id: 2, label: "Client idéal", range: [4, 5] },
  { id: 3, label: "L’offre", range: [6, 8] },
  { id: 4, label: "Landing page", range: [9, 10] },
  { id: 5, label: "Attention", range: [11, 15] },
  { id: 6, label: "Conversion", range: [16, 22] },
  { id: 7, label: "Pilotage", range: [23, 26] },
] as const;

export const chapterOf = (slideNumber: number) =>
  CHAPTERS.find((c) => slideNumber >= c.range[0] && slideNumber <= c.range[1]) ?? CHAPTERS[0];
