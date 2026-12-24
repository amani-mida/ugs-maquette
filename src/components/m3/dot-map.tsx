/** Contour simplifié de la Côte d'Ivoire (longitude, latitude), purement décoratif. */
const outline: [number, number][] = [
  [-7.5, 4.35], [-6.6, 4.7], [-5.3, 5.15], [-4, 5.25], [-3.1, 5.1], [-2.8, 5.35], [-3.2, 6.3], [-3.25, 6.8],
  [-2.9, 7.5], [-2.5, 8.2], [-2.7, 9.1], [-2.8, 9.7], [-3.3, 9.9], [-4.3, 9.7], [-4.8, 9.8], [-5.1, 10.3],
  [-5.5, 10.45], [-6, 10.2], [-6.25, 10.7], [-6.9, 10.35], [-7.4, 10.4], [-7.9, 10.2], [-8.2, 9.9], [-7.9, 9.1],
  [-7.7, 8.4], [-8.2, 8.2], [-8.3, 7.6], [-8.5, 7.3], [-8.4, 6.6], [-8.6, 6.4], [-7.9, 6.1], [-7.4, 5.8], [-7.5, 5],
];
const hubs: [number, number][] = [[-4.02, 5.34], [-5.28, 6.82], [-5.03, 7.69], [-5.63, 9.46], [-6.64, 4.75], [-7.55, 7.41]];

const STEP = 0.16;

function isInside(lon: number, lat: number): boolean {
  let inside = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [xi, yi] = outline[i];
    const [xj, yj] = outline[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function buildDots(): { land: string; hub: string } {
  let land = "";
  let hub = "";
  for (let lat = 10.75; lat > 4.2; lat -= STEP) {
    for (let lon = -8.7; lon < -2.4; lon += STEP) {
      if (!isInside(lon, lat)) {
        continue;
      }
      const dot = `M${((lon + 8.7) * 40).toFixed(1)} ${((10.75 - lat) * 40 + 4).toFixed(1)}h0`;
      if (hubs.some(([x, y]) => Math.hypot(x - lon, y - lat) < 0.3)) {
        hub += dot;
      } else {
        land += dot;
      }
    }
  }
  return { land, hub };
}

const dots = buildDots();

export function DotMap({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 252 266" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round">
      <path d={dots.land} strokeWidth="2.6" opacity=".4" />
      <path d={dots.hub} strokeWidth="4.6" />
    </svg>
  );
}
