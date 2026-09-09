// Shared by the texture shader and geographic connections. Coordinates are
// longitude east, latitude north; +Z faces the viewer before rotation.
export const GLOBE_RADIUS = 390;
export const GLOBE_CENTER = [500, 470];
export const LOCATIONS = [
  [-22.91, -43.17], // Rio de Janeiro, South America
  [40.71, -74.01],  // New York, North America
  [51.51, -.13],    // London, Europe
  [-1.29, 36.82],   // Nairobi, Africa
  [1.35, 103.82],   // Singapore, Asia
  [-33.87, 151.21], // Sydney, Oceania
];
export const CONNECTIONS = [[0, 1], [0, 2], [2, 3], [2, 4], [3, 4], [4, 5]];

export function locationVector([latitude, longitude]) {
  const lat = latitude * Math.PI / 180;
  const lon = longitude * Math.PI / 180;
  return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
}

export function rotateGlobe([x, y, z], angle) {
  const a = x * Math.cos(angle) + z * Math.sin(angle);
  const b = -x * Math.sin(angle) + z * Math.cos(angle);
  const c = y * Math.cos(.15) - b * Math.sin(.15);
  const d = y * Math.sin(.15) + b * Math.cos(.15);
  return [a * Math.cos(-.12) - c * Math.sin(-.12), a * Math.sin(-.12) + c * Math.cos(-.12), d];
}

export function viewToGlobeMatrix(angle) {
  // The inverse of an orthonormal rotation is its transpose. WebGL expects
  // column-major elements; these rows are the inverse's columns.
  return new Float32Array([
    ...rotateGlobe([1, 0, 0], angle),
    ...rotateGlobe([0, 1, 0], angle),
    ...rotateGlobe([0, 0, 1], angle),
  ].map((_, index, matrix) => matrix[(index % 3) * 3 + Math.floor(index / 3)]));
}

export function routePoint(from, to, progress) {
  const dot = Math.max(-1, Math.min(1, from.reduce((sum, n, i) => sum + n * to[i], 0)));
  const angle = Math.acos(dot);
  const denominator = Math.sin(angle);
  const a = denominator > .00001 ? Math.sin((1 - progress) * angle) / denominator : 1 - progress;
  const b = denominator > .00001 ? Math.sin(progress * angle) / denominator : progress;
  const altitude = 1.008 + Math.sin(progress * Math.PI) * .13;
  return from.map((value, i) => (value * a + to[i] * b) * altitude);
}

export function projectGlobe(point, angle) {
  const [x, y, z] = rotateGlobe(point, angle);
  // Connections behind the solid sphere are occluded, including arcs whose
  // endpoints have passed the horizon. High arcs may remain above the limb.
  const visible = z >= 0 || x * x + y * y > 1.012;
  return { x: GLOBE_CENTER[0] + x * GLOBE_RADIUS, y: GLOBE_CENTER[1] - y * GLOBE_RADIUS, z, visible };
}
