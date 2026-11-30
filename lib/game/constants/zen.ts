/**
 * The zen monsters drop. These figures are not in the synced server config: they are the GameServer's
 * MoneyAmountDropRate_AL0 and PartyMoneyAmountDropRate1-5 (GameServerInfo - Common.dat), Icarus's
 * MoneyDropRate (MapManager.txt), the zen option of ItemOption.txt, and the Icarus spots of
 * MonsterSetBase.txt with their monsters' levels (Monster.txt). Keep them in step by hand when those
 * change.
 */
export const ZEN = {
  /** MoneyAmountDropRate: a kill's zen in % of the monster's own experience at the server's rate. */
  amountPercent: 50,
  /** Icarus's MoneyDropRate: what its monsters drop, in % of what they would drop on another map. */
  icarusPercent: 180,
  /** PartyMoneyAmountDropRate1-5: a pile in % of one player's alone, by party members near the monster. */
  partyPercent: [100, 50, 30, 15, 8],
  /** What each piece with the excellent zen option adds to the zen of a kill, in %. */
  optionPercent: 40,
  /** A full zen set: helm, armour, pants, gloves, boots, Ring of Ice and Ring of Poison. */
  fullSetPieces: 7,
} as const;

/** Where the monsters of Icarus spawn (an area from x1,y1 to x2,y2), the highest level first. */
export const ICARUS_ZEN_SPOTS = [
  {
    monster: "Phoenix of Darkness",
    level: 108,
    count: 4,
    x1: 35,
    y1: 226,
    x2: 45,
    y2: 236,
  },
  {
    monster: "Great Drakan",
    level: 100,
    count: 7,
    x1: 37,
    y1: 140,
    x2: 62,
    y2: 171,
  },
  {
    monster: "Phantom Knight",
    level: 96,
    count: 7,
    x1: 60,
    y1: 66,
    x2: 80,
    y2: 88,
  },
  {
    monster: "Alpha Crust",
    level: 92,
    count: 5,
    x1: 41,
    y1: 189,
    x2: 55,
    y2: 211,
  },
  { monster: "Drakan", level: 86, count: 6, x1: 28, y1: 95, x2: 46, y2: 117 },
  {
    monster: "Queen Rainier",
    level: 82,
    count: 7,
    x1: 34,
    y1: 23,
    x2: 58,
    y2: 45,
  },
  {
    monster: "Mega Crust",
    level: 78,
    count: 8,
    x1: 87,
    y1: 37,
    x2: 97,
    y2: 67,
  },
  { monster: "Alquamos", level: 75, count: 6, x1: 34, y1: 23, x2: 58, y2: 45 },
] as const;

type IcarusZenSpot = (typeof ICARUS_ZEN_SPOTS)[number];

const sameArea = (a: IcarusZenSpot, b: IcarusZenSpot) =>
  a.x1 === b.x1 && a.y1 === b.y1 && a.x2 === b.x2 && a.y2 === b.y2;

/**
 * The areas of the spots, numbered as on the map from 1: spots of the same area (monsters that spawn
 * together) share one.
 */
export const ICARUS_ZEN_AREAS = ICARUS_ZEN_SPOTS.filter(
  (spot, index) =>
    ICARUS_ZEN_SPOTS.findIndex((other) => sameArea(other, spot)) === index,
);

/** The number of a spot's area on the map. */
export const icarusZenAreaNumber = (spot: IcarusZenSpot) =>
  ICARUS_ZEN_AREAS.findIndex((area) => sameArea(area, spot)) + 1;

/**
 * The average zen of one pile a monster of `level` drops in Icarus for one player alone wearing
 * `optionPieces` pieces with the zen option, at the server's `experienceRate` (AddExperienceRate).
 * As the GameServer (Monster.cpp gObjMonsterMoneyDrop): the monster's experience before the
 * killer's level, then the rates in whole numbers; a pile holds from half of that to all of it.
 */
export const averageIcarusZen = (
  level: number,
  experienceRate: number,
  optionPieces = 0,
) => {
  let experience = Math.floor(((level + 25) * level) / 3);
  if (level >= 65) experience += (level - 64) * Math.floor(level / 4);
  experience += Math.floor(experience / 4);

  let most = experience * experienceRate;
  most = Math.floor((most * ZEN.amountPercent) / 100);
  most = Math.floor((most * ZEN.icarusPercent) / 100);
  most = Math.floor((most * (100 + ZEN.optionPercent * optionPieces)) / 100);

  return Math.floor((Math.floor(most / 2) + most) / 2);
};
