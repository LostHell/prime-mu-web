import { ICARUS_ZEN_SPOTS, averageIcarusZen } from "./zen";

test("gives the GameServer's average pile in Icarus", () => {
  // Great Drakan at 100x: 6,332 experience x 100 x 50% x 180% = 569,880 at most, 284,940 at least.
  expect(averageIcarusZen(100, 100)).toBe(427_410);
  // Under level 65 no extra for the level: 1,082 experience, 97,380 at most.
  expect(averageIcarusZen(40, 100)).toBe(73_035);
});

test("lists the spots from the most zen to the least", () => {
  const levels = ICARUS_ZEN_SPOTS.map((spot) => spot.level);

  expect(levels).toEqual([...levels].sort((a, b) => b - a));
});
