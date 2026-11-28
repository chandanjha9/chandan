import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { STATIONS } from './stations.js';
import { journey, stationAt, STATION_RANGES, STATION_COUNT, TRAVEL_SHARE } from '../state/journey.js';

const LAMBDA = 4;
const smooth = (x) => x * x * (3 - 2 * x);

/**
 * Maps journey offset (0→1) to a curve parameter t (0→1).
 * Control point k sits exactly at t = k / 8. Within a station's range the camera
 * spends the first TRAVEL_SHARE travelling in from the previous station, then holds
 * while the scene's local animation plays.
 */
export function offsetToCurveT(offset) {
  const k = stationAt(offset);
  if (k === 0) return 0;
  const [a, b] = STATION_RANGES[k];
  const travel = Math.min(1, (offset - a) / ((b - a) * TRAVEL_SHARE));
  return (k - 1 + smooth(Math.max(0, travel))) / (STATION_COUNT - 1);
}

export default function CameraRig() {
  const camera = useThree((s) => s.camera);

  const { posCurve, lookCurve } = useMemo(() => {
    const toVecs = (key) => STATIONS.map((s) => new THREE.Vector3(...s[key]));
    return {
      posCurve: new THREE.CatmullRomCurve3(toVecs('cam'), false, 'centripetal'),
      lookCurve: new THREE.CatmullRomCurve3(toVecs('look'), false, 'centripetal'),
    };
  }, []);

  const pos = useRef(posCurve.getPoint(0).clone());
  const look = useRef(lookCurve.getPoint(0).clone());
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, rawDelta) => {
    // Clamp delta so a backgrounded tab does not produce one giant jump.
    const delta = Math.min(rawDelta, 0.1);
    const t = offsetToCurveT(journey.offset);
    // getPoint (not getPointAt) so each station lands exactly on its control point.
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
  });

  return null;
}
