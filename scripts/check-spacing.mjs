// Prints the camera-path length between each pair of stations.
// Every segment gets the same share of scroll, so unequal lengths mean the camera
// travels faster on some legs than others. Keep max/min close to 1 (≤ 1.25).
// Run: npm run check:spacing
import * as THREE from 'three';
import { STATIONS } from '../src/three/stations.js';

const SAMPLES = 100;
let worst = 0;
for (const key of ['cam', 'look']) {
  const curve = new THREE.CatmullRomCurve3(STATIONS.map((s) => new THREE.Vector3(...s[key])), false, 'centripetal');
  const n = STATIONS.length - 1;
  const segs = [];
  for (let k = 0; k < n; k++) {
    let len = 0;
    let prev = curve.getPoint(k / n);
    for (let i = 1; i <= SAMPLES; i++) {
      const p = curve.getPoint((k + i / SAMPLES) / n);
      len += p.distanceTo(prev);
      prev = p;
    }
    segs.push(len);
  }
  const ratio = Math.max(...segs) / Math.min(...segs);
  if (key === 'cam') worst = ratio;
  console.log(`${key.padEnd(4)} ${segs.map((s) => s.toFixed(2).padStart(6)).join(' ')}   max/min ${ratio.toFixed(2)}`);
}
process.exitCode = worst > 1.25 ? 1 : 0;
