/** Heavy pixel E + J monogram, one source of truth for the nav, OG cards and favicon. */
const letterE = [
  "1111111",
  "1111111",
  "1100000",
  "1111100",
  "1111100",
  "1100000",
  "1100000",
  "1111111",
  "1111111",
];

const letterJ = [
  "0011111",
  "0011111",
  "0000110",
  "0000110",
  "0000110",
  "0000110",
  "1000110",
  "1111110",
  "0111100",
];

const monogramRows = letterE.map((row, index) => `${row}0${letterJ[index]}`);

export const brandMarkViewBox = "0 0 15 9";

/** Horizontal runs of filled pixels, merged so the SVG stays small. */
export const brandMarkRects = monogramRows.flatMap((row, y) =>
  [...row.matchAll(/1+/g)].map((run) => ({
    x: run.index,
    y,
    width: run[0].length,
  })),
);
