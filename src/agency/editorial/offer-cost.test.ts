import { it, expect } from "vitest";
import { compareFees } from "./offer-cost";

it.each([
  [
    ["1000", "200", "25", "160", "0"],
    [640, 550, 600],
  ],
  [
    ["1000", "200", "25", "180", "30"],
    [590, 520, 570],
  ],
  [
    ["5000", "1000", "12", "450", "80"],
    [3470, 3320, 3440],
  ],
  [
    ["500", "100", "25", "160", "40"],
    [200, 235, 260],
  ],
  [
    ["10,50", "1.00", "50", "5.25", "0"],
    [4.25, 4.25, 4.75],
  ],
  [
    ["0", "0", "0", "80", "0"],
    [-80, 0, 0],
  ],
] as const)("reconciles all three models %s", (inputs, expected) => {
  expect(compareFees([...inputs])?.map((x) => x.remaining)).toEqual(expected);
});
it("rejects incomplete or inconsistent values", () => {
  for (const bad of [
    "",
    "-2",
    "Infinity",
    "33.333",
    "1e3",
    "100.01",
    "9".repeat(12),
  ])
    expect(compareFees(["100", "20", bad, "100", "2"])).toBeUndefined();
  expect(compareFees(["200", "240", "10", "0", "0"])).toBeUndefined();
});
