import { useEffect, useRef } from 'react';
import { journey, stationProgress } from '../state/journey.js';
import { STATIONS } from '../three/stations.js';

// Visible only with ?debug in the URL. Shows the live scroll → station mapping.
export default function DebugHud() {
  const el = useRef();
  useEffect(() => {
    let raf;
    const tick = () => {
      const s = journey.station;
      if (el.current) {
        el.current.textContent =
          `offset ${journey.offset.toFixed(3)}  ·  station ${s} ${STATIONS[s].name}` +
          `  ·  local ${stationProgress(journey.offset, s).toFixed(2)}`;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <div ref={el} className="debug-hud" aria-hidden="true" />;
}
