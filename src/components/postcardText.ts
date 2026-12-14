// Word bounds in the sample's 950 × 475 coordinate space. No screen or file access.
export type Point = {x: number, y: number};
const rows: [number, number, string, number[]][] = [
  [112, 156, "Fort Kochi", [470, 578, 587, 720]],
  [195, 224, "Meet me at the jetty", [472, 536, 551, 584, 600, 630, 647, 694, 710, 789]],
  [233, 262, "near the fishing nets.", [473, 538, 552, 600, 614, 724, 736, 810]],
  [271, 300, "The last ferry leaves", [474, 523, 536, 598, 612, 692, 703, 798]],
  [309, 338, "at six this evening.", [474, 507, 522, 567, 580, 643, 659, 784]],
];
export const fullText = rows.map(row => row[2]).join("\n");

export function readArea(a: Point, b: Point) {
  const left = Math.min(a.x, b.x), right = Math.max(a.x, b.x);
  const top = Math.min(a.y, b.y), bottom = Math.max(a.y, b.y);
  // A click or tap picks a line. A drag picks just the words it crosses.
  const tap = right - left < 5 && bottom - top < 5;
  return rows.map(([y, end, line, xs]) => {
    if (bottom < y || top > end) return "";
    if (tap) return left >= xs[0] && left <= xs[xs.length - 1] ? line : "";
    return line.split(" ").filter((_, i) => right > xs[2*i] && left < xs[2*i+1]).join(" ");
  }).filter(Boolean).join("\n");
}
