import { ICARUS_TERRAIN_BOUNDS } from "./icarus-terrain";
import {
  ICARUS_ZEN_AREAS,
  ICARUS_ZEN_SPOTS,
  ZEN,
  averageIcarusZen,
  icarusZenAreaNumber,
} from "./zen";

test("gives the GameServer's average pile in Icarus", () => {
  // Great Drakan at 100x: 6,332 experience x 100 x 50% x 180% = 569,880 at most, 284,940 at least.
  expect(averageIcarusZen(100, 100)).toBe(427_410);
  // Under level 65 no extra for the level: 1,082 experience, 97,380 at most.
  expect(averageIcarusZen(40, 100)).toBe(73_035);
});

test("adds the zen option of each piece worn, as the GameServer", () => {
  // 569,880 x (100 + 40 x 7)% = 2,165,544 at most, 1,082,772 at least.
  expect(averageIcarusZen(100, 100, ZEN.fullSetPieces)).toBe(1_624_158);
});

test("lists the spots from the most zen to the least", () => {
  const levels = ICARUS_ZEN_SPOTS.map((spot) => spot.level);

  expect(levels).toEqual([...levels].sort((a, b) => b - a));
});

test("numbers the areas, spots that spawn together sharing one", () => {
  expect(ICARUS_ZEN_SPOTS.map(icarusZenAreaNumber)).toEqual([
    1, 2, 3, 4, 5, 6, 7, 6,
  ]);
  expect(ICARUS_ZEN_AREAS).toHaveLength(7);
});

test("puts every spot on the reachable ground of the map", () => {
  for (const spot of ICARUS_ZEN_SPOTS) {
    expect(spot.x1).toBeGreaterThanOrEqual(ICARUS_TERRAIN_BOUNDS.x1);
    expect(spot.x2).toBeLessThanOrEqual(ICARUS_TERRAIN_BOUNDS.x2);
    expect(spot.y1).toBeGreaterThanOrEqual(ICARUS_TERRAIN_BOUNDS.y1);
    expect(spot.y2).toBeLessThanOrEqual(ICARUS_TERRAIN_BOUNDS.y2);
  }
});
