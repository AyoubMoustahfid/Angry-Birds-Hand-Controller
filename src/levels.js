// World units match the 1280 × 720 camera stage. Every base sits at y = 650.
export const MATERIALS = {
  wood: { fill: '#d78b40', density: 0.0032, hp: 49, points: 100, restitution: 0.11 },
  stone: { fill: '#95a8be', density: 0.0062, hp: 112, points: 200, restitution: 0.04 },
  glass: { fill: '#8be8ff', density: 0.0017, hp: 23, points: 150, restitution: 0.17 },
  tnt: { fill: '#e64e32', density: 0.0038, hp: 24, points: 500, restitution: 0.08, explosive: true },
};
export const PIG_SCORE = 1000,
  SMALL_PIG_SCORE = 1500;
const floor = 650;
function level(name, birdTypes, build) {
  const blocks = [],
    pigs = [];
  const box = (x, base, w, h, type = 'wood') => blocks.push({ x, y: base - h / 2, w, h, type });
  const pig = (x, base, r = 21) => pigs.push({ x, y: base - r, r });
  function tower(x, tiers, width = 118, base = floor) {
    for (const [post, roof, occupant = true, height = 90] of tiers) {
      for (const side of [-1, 1]) box(x + side * (width / 2 - 17), base, 28, height, post);
      if (occupant === 'tnt') box(x, base, 52, 52, 'tnt');
      else if (occupant) pig(x, base, 20);
      base -= height;
      box(x, base, width, 26, roof);
      base -= 26;
    }
    return base;
  }
  build({ box, pig, tower });
  return { name, birds: birdTypes.length, birdTypes, blocks, pigs };
}
export const LEVELS = [
  level('High Rise', ['white', 'yellow', 'red', 'blue', 'black'], ({ tower, pig }) => {
    pig(774, tower(774, [['wood', 'glass']]));
    pig(
      940,
      tower(940, [
        ['glass', 'wood', 'tnt'],
        ['wood', 'stone'],
      ]),
    );
    pig(1112, tower(1112, [['stone', 'wood']]));
  }),
];
