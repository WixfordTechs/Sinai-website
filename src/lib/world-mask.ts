// Simplified world land mask for the dotted network map.
// Each key is a latitude band centre (5° bands); each value lists land as [fromLng, toLng] ranges.
// Hand-made and intentionally low detail: it only needs to read as a stylised world map.
export const LAND: Record<number, [number, number][]> = {
  80: [[-70, -20], [15, 30], [50, 65], [95, 110]],
  75: [[-120, -70], [-60, -20], [55, 65], [80, 115], [135, 150]],
  70: [[-165, -140], [-140, -70], [-55, -22], [18, 30], [30, 180]],
  65: [[-167, -140], [-140, -62], [-52, -38], [-24, -14], [12, 30], [30, 180]],
  60: [[-165, -140], [-140, -65], [-48, -42], [5, 30], [30, 165]],
  55: [[-132, -95], [-78, -60], [-7, -1], [8, 140], [155, 162]],
  50: [[-127, -55], [-5, 1], [-2, 140], [142, 144]],
  45: [[-124, -65], [-1, 135], [140, 145]],
  40: [[-124, -74], [-9, 3], [8, 18], [20, 45], [45, 122], [139, 142]],
  35: [[-120, -76], [-7, 10], [33, 48], [45, 120], [126, 129], [132, 140]],
  30: [[-115, -81], [-10, 32], [35, 120]],
  25: [[-110, -97], [-82, -80], [-16, 35], [37, 57], [62, 92], [95, 120], [120, 122]],
  20: [[-105, -87], [-84, -74], [-17, 38], [40, 58], [70, 87], [92, 110]],
  15: [[-92, -83], [-17, 40], [40, 51], [43, 52], [74, 80], [95, 109], [120, 124]],
  10: [[-85, -77], [-75, -60], [-15, 50], [76, 80], [98, 106], [122, 126]],
  5: [[-78, -50], [-10, 48], [80, 81], [100, 104], [109, 119]],
  0: [[-80, -48], [9, 42], [98, 106], [109, 118], [120, 125]],
  [-5]: [[-81, -35], [12, 40], [105, 115], [131, 150]],
  [-10]: [[-78, -36], [13, 40], [130, 142]],
  [-15]: [[-75, -39], [12, 40], [44, 50], [124, 145]],
  [-20]: [[-70, -40], [13, 35], [44, 48], [114, 149]],
  [-25]: [[-70, -47], [15, 33], [113, 153]],
  [-30]: [[-71, -50], [17, 31], [115, 153]],
  [-35]: [[-72, -56], [18, 25], [116, 150], [173, 178]],
  [-40]: [[-73, -62], [145, 148], [172, 176]],
  [-45]: [[-75, -65], [167, 171]],
  [-50]: [[-75, -68]],
  [-55]: [[-72, -66]],
};

export const MAP = { north: 80, south: -58 } as const;

const BANDS = Object.keys(LAND).map(Number).sort((a, b) => b - a);

/** Land ranges at any latitude: interpolates between neighbouring bands when their shapes match, for smoother coastlines. */
function rangesAt(lat: number): [number, number][] {
  const upper = [...BANDS].reverse().find((b) => b >= lat) ?? BANDS[0];
  const lower = BANDS.find((b) => b <= lat) ?? BANDS[BANDS.length - 1];
  const a = LAND[upper], b = LAND[lower];
  const aligned = a.length === b.length && a.every(([x1, x2], i) => Math.abs(x1 - b[i][0]) < 25 && Math.abs(x2 - b[i][1]) < 25);
  if (upper === lower || !aligned) return Math.abs(lat - upper) < Math.abs(lat - lower) ? a : b;
  const t = (upper - lat) / (upper - lower);
  return a.map(([x1, x2], i) => [x1 + (b[i][0] - x1) * t, x2 + (b[i][1] - x2) * t] as [number, number]);
}

/** True if (lat, lng) falls on land in the simplified mask. */
export function isLand(lat: number, lng: number) {
  if (lat > MAP.north || lat < -57) return false;
  return rangesAt(lat).some(([a, b]) => lng >= a && lng <= b);
}
