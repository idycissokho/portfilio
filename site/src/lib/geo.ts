// Projection du GeoJSON des régions du Sénégal en chemins SVG, au moment du build.
// Aucun JavaScript cartographique n'est envoyé au navigateur.
import regions from '../data/senegal-regions.geojson?raw';

type Ring = [number, number][];

const BOUNDS = { minLon: -17.6, maxLon: -11.3, minLat: 12.25, maxLat: 16.75 };
const COS = Math.cos((14.5 * Math.PI) / 180);
export const MAP_W = 1000;
const K = MAP_W / ((BOUNDS.maxLon - BOUNDS.minLon) * COS);
export const MAP_H = Math.round((BOUNDS.maxLat - BOUNDS.minLat) * K);

/** Longitude/latitude -> coordonnées SVG (viewBox 0 0 MAP_W MAP_H). */
export function project(lon: number, lat: number): [number, number] {
  return [(lon - BOUNDS.minLon) * COS * K, (BOUNDS.maxLat - lat) * K];
}

// Douglas-Peucker : allège les contours sans changer leur silhouette.
function simplify(points: [number, number][], tol: number): [number, number][] {
  if (points.length < 4) return points;
  const sq = tol * tol;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack: [number, number][] = [[0, points.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop()!;
    const [ax, ay] = points[a];
    const [bx, by] = points[b];
    const dx = bx - ax, dy = by - ay;
    const len = dx * dx + dy * dy || 1;
    let max = 0, idx = -1;
    for (let i = a + 1; i < b; i++) {
      const [px, py] = points[i];
      const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len));
      const ex = ax + t * dx - px, ey = ay + t * dy - py;
      const d = ex * ex + ey * ey;
      if (d > max) { max = d; idx = i; }
    }
    if (max > sq && idx > 0) {
      keep[idx] = 1;
      stack.push([a, idx], [idx, b]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

function ringToPath(ring: Ring, tol: number) {
  const pts = simplify(ring.map(([lon, lat]) => project(lon, lat)), tol);
  if (pts.length < 3) return '';
  return 'M' + pts.map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`).join('L') + 'Z';
}

export interface RegionShape { name: string; d: string }

export function senegalRegions(tol = 0.9): RegionShape[] {
  const geo = JSON.parse(regions);
  return geo.features.map((f: any) => {
    const polys: Ring[][] = f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [f.geometry.coordinates];
    const d = polys.map((poly) => poly.map((r) => ringToPath(r, tol)).join('')).join('');
    return { name: f.properties.name as string, d };
  });
}

// Chefs-lieux de région (coordonnées approximatives) + Bakel
export const PLACES: Record<string, [number, number]> = {
  Dakar: [-17.44, 14.69],
  Thiès: [-16.93, 14.79],
  Diourbel: [-16.23, 14.65],
  Fatick: [-16.41, 14.34],
  Kaolack: [-16.07, 14.15],
  Kaffrine: [-15.55, 14.1],
  Louga: [-16.22, 15.62],
  'Saint-Louis': [-16.49, 16.03],
  Matam: [-13.26, 15.66],
  Tambacounda: [-13.67, 13.77],
  Kédougou: [-12.18, 12.56],
  Kolda: [-14.94, 12.89],
  Sédhiou: [-15.56, 12.71],
  Ziguinchor: [-16.27, 12.56],
  Bakel: [-12.46, 14.9],
};

export function placePoints(names: string[] = Object.keys(PLACES)) {
  return names.map((name) => {
    const [x, y] = project(...PLACES[name]);
    return { name, x: +x.toFixed(1), y: +y.toFixed(1) };
  });
}

// Lignes topographiques déterministes (bruit pseudo-aléatoire stable d'un build à l'autre)
function rand(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

export function contours(opts: { cx: number; cy: number; count: number; step: number; seed: number; rx?: number; ry?: number }) {
  const r = rand(opts.seed);
  const harmonics = [0, 1, 2].map(() => ({ a: 0.05 + r() * 0.08, f: 2 + Math.floor(r() * 4), p: r() * Math.PI * 2 }));
  const out: string[] = [];
  for (let i = 1; i <= opts.count; i++) {
    const base = i * opts.step;
    const pts: string[] = [];
    const N = 48;
    for (let k = 0; k <= N; k++) {
      const t = (k / N) * Math.PI * 2;
      let m = 1;
      for (const h of harmonics) m += h.a * Math.sin(h.f * t + h.p + i * 0.18);
      const x = opts.cx + Math.cos(t) * base * (opts.rx ?? 1.25) * m;
      const y = opts.cy + Math.sin(t) * base * (opts.ry ?? 0.85) * m;
      pts.push(`${Math.round(x)} ${Math.round(y)}`);
    }
    out.push('M' + pts.join('L') + 'Z');
  }
  return out;
}
