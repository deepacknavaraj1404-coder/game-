/**
 * Core configuration for Orbit 40.
 * Defines the game duration, total numbers, and the concentric circular orbits.
 */

export const GAME_DURATION = 90; // 90 seconds (01:30)
export const TOTAL_NUMBERS = 40; // Numbers 1 through 40

/**
 * Six concentric orbits arranged from innermost to outermost.
 * Diameter percentages leave a uniform 14% diameter gap (7% radial gap)
 * between adjacent rings so numbers remain distinct and non-overlapping
 * across desktop, tablet, and mobile viewports.
 *
 * Total slots: 3 + 5 + 6 + 7 + 9 + 10 = 40
 */
export const ORBIT_CONFIGS = [
  {
    id: 'orbit-1',
    diameterPercent: 22,
    nodeCount: 3,
    direction: 'cw',
    durationSeconds: 18,
    color: '#9B82E0', // Soft pastel purple
    fillSoft: '#F2EDFD',
    startAngleDeg: -90,
  },
  {
    id: 'orbit-2',
    diameterPercent: 36,
    nodeCount: 5,
    direction: 'ccw',
    durationSeconds: 24,
    color: '#F39C6B', // Soft pastel orange
    fillSoft: '#FFF2EA',
    startAngleDeg: -54,
  },
  {
    id: 'orbit-3',
    diameterPercent: 50,
    nodeCount: 6,
    direction: 'cw',
    durationSeconds: 30,
    color: '#5AC4DB', // Soft pastel cyan
    fillSoft: '#EBF9FC',
    startAngleDeg: -30,
  },
  {
    id: 'orbit-4',
    diameterPercent: 64,
    nodeCount: 7,
    direction: 'ccw',
    durationSeconds: 26,
    color: '#EC82B4', // Soft pastel pink
    fillSoft: '#FDEEF5',
    startAngleDeg: -75,
  },
  {
    id: 'orbit-5',
    diameterPercent: 78,
    nodeCount: 9,
    direction: 'cw',
    durationSeconds: 38,
    color: '#E7BF44', // Soft pastel yellow
    fillSoft: '#FDF8E4',
    startAngleDeg: -10,
  },
  {
    id: 'orbit-6',
    diameterPercent: 92,
    nodeCount: 10,
    direction: 'ccw',
    durationSeconds: 34,
    color: '#73C9AA', // Soft pastel mint-teal
    fillSoft: '#EAF8F2',
    startAngleDeg: -45,
  },
];

/**
 * Generates an array of numbers 1..TOTAL_NUMBERS and distributes them
 * across the 6 orbits using Fisher-Yates shuffle so every round is unique.
 *
 * Each node stores its value, its orbit id, and its fixed angle (in degrees)
 * along that orbit's perimeter.
 */
export function generateOrbitLayout() {
  // Create numbers 1 through 40
  const numbers = Array.from({ length: TOTAL_NUMBERS }, (_, index) => index + 1);

  // Fisher-Yates shuffle for fair random placement
  for (let i = numbers.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
  }

  let cursor = 0;

  return ORBIT_CONFIGS.map((orbit) => {
    const stepDeg = 360 / orbit.nodeCount;
    const nodes = [];

    for (let i = 0; i < orbit.nodeCount; i += 1) {
      const value = numbers[cursor];
      cursor += 1;

      nodes.push({
        value,
        angleDeg: orbit.startAngleDeg + i * stepDeg,
      });
    }

    return {
      ...orbit,
      nodes,
    };
  });
}
