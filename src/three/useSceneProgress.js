import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { journey, stationProgress } from '../state/journey.js';

/**
 * Normalised progress (0→1) within a station's scroll range, updated every frame.
 * Returns a ref so consumers read it inside their own useFrame without re-rendering.
 * Driven by scroll, not wall-clock time, so scrolling back reverses it exactly.
 */
export function useSceneProgress(stationIndex) {
  const ref = useRef(0);
  useFrame(() => {
    ref.current = stationProgress(journey.offset, stationIndex);
  });
  return ref;
}
