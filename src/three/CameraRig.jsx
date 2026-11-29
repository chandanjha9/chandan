import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { STATIONS } from './stations.js';
import { journey, stationAt, STATION_RANGES, STATION_COUNT, TRAVEL_SHARE } from '../state/journey.js';

const LAMBDA = 4;
// ?debug exposes the live camera position for the scroll smoothness check.
const DEBUG = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug');
const smooth = (x) => x * x * (3 - 2 * x);

/**
 * Maps journey offset (0→1) to { seg, s }: the leg the camera is on (arriving at
 * station seg + 1) and the eased fraction 0→1 travelled along it. Within a station's
 * range the camera spends the first TRAVEL_SHARE travelling in from the previous
 * station, then holds while the scene's local animation plays.
 */
export function offsetToLeg(offset) {
  const k = stationAt(offset);
  if (k === 0) return { seg: 0, s: 0 };
  const [a, b] = STATION_RANGES[k];
  const travel = Math.min(1, Math.max(0, (offset - a) / ((b - a) * TRAVEL_SHARE)));
  return { seg: k - 1, s: smooth(travel) };
}

const ARC_SAMPLES = 48;

/**
 * Per-leg arc-length tables. getPoint is parameterised per control point, not by
 * distance, so speed varies inside a leg; these tables convert "fraction of the
 * leg's length" into the curve parameter so motion inside each leg is even.
 * Stations still land exactly on their control points.
 */
function buildArcTables(curve, legs) {
  return Array.from({ length: legs }, (_, k) => {
    const lengths = [0];
    let prev = curve.getPoint(k / legs);
    for (let i = 1; i <= ARC_SAMPLES; i++) {
      const p = curve.getPoint((k + i / ARC_SAMPLES) / legs);
      lengths.push(lengths[i - 1] + p.distanceTo(prev));
      prev = p;
    }
    return lengths;
  });
}

function legFractionToT(tables, legs, seg, s) {
  const lengths = tables[seg];
  const target = s * lengths[ARC_SAMPLES];
  let i = 1;
  while (i < ARC_SAMPLES && lengths[i] < target) i++;
  const span = lengths[i] - lengths[i - 1] || 1;
  const local = (i - 1 + (target - lengths[i - 1]) / span) / ARC_SAMPLES;
  return (seg + local) / legs;
}

export default function CameraRig() {
  const camera = useThree((s) => s.camera);

  const { posCurve, lookCurve, arcTables } = useMemo(() => {
    const toVecs = (key) => STATIONS.map((s) => new THREE.Vector3(...s[key]));
    const pc = new THREE.CatmullRomCurve3(toVecs('cam'), false, 'centripetal');
    return {
      posCurve: pc,
      lookCurve: new THREE.CatmullRomCurve3(toVecs('look'), false, 'centripetal'),
      arcTables: buildArcTables(pc, STATION_COUNT - 1),
    };
  }, []);

  const pos = useRef(posCurve.getPoint(0).clone());
  const look = useRef(lookCurve.getPoint(0).clone());
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, rawDelta) => {
    // Clamp delta so a backgrounded tab does not produce one giant jump.
    const delta = Math.min(rawDelta, 0.1);
    const { seg, s } = offsetToLeg(journey.offset);
    // Even speed along the camera path; the look-at target shares the same t so the
    // two stay in step. getPoint (not getPointAt) keeps station stops exact.
    const t = legFractionToT(arcTables, STATION_COUNT - 1, seg, s);
    posCurve.getPoint(t, targetPos);
    lookCurve.getPoint(t, targetLook);

    // Slight idle drift on the hero only, fading out as the journey begins.
    const heroWeight = 1 - Math.min(1, journey.offset / STATION_RANGES[0][1]);
    if (heroWeight > 0) {
      const time = state.clock.elapsedTime;
      targetPos.x += Math.sin(time * 0.35) * 0.15 * heroWeight;
      targetPos.y += Math.sin(time * 0.5) * 0.05 * heroWeight;
    }

    const p = pos.current;
    const l = look.current;
    p.x = THREE.MathUtils.damp(p.x, targetPos.x, LAMBDA, delta);
    p.y = THREE.MathUtils.damp(p.y, targetPos.y, LAMBDA, delta);
    p.z = THREE.MathUtils.damp(p.z, targetPos.z, LAMBDA, delta);
    l.x = THREE.MathUtils.damp(l.x, targetLook.x, LAMBDA, delta);
    l.y = THREE.MathUtils.damp(l.y, targetLook.y, LAMBDA, delta);
    l.z = THREE.MathUtils.damp(l.z, targetLook.z, LAMBDA, delta);

    camera.position.copy(p);
    camera.lookAt(l);
    if (DEBUG) window.__rig = { x: p.x, y: p.y, z: p.z, seg, s, offset: journey.offset };
  });

  return null;
}
