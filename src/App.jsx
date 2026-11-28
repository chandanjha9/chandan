import { lazy, Suspense, useEffect, useRef } from 'react';
import { attachJourney, JOURNEY_VH } from './state/journey.js';
import { useInView } from './hooks/useInView.js';
import { useAfterLoad } from './hooks/useAfterLoad.js';
import { Hero, SceneCopy } from './overlay/JourneyCopy.jsx';
import DebugHud from './overlay/DebugHud.jsx';
import Stats from './sections/Stats.jsx';

const JourneyCanvas = lazy(() => import('./three/JourneyCanvas.jsx'));
const debug = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug');

export default function App() {
  const journeyRef = useRef(null);
  useEffect(() => attachJourney(journeyRef.current), []);
  // The canvas exists only while the journey is on screen; past scene 8 it
  // unmounts and the WebGL context is released.
  const journeyVisible = useInView(journeyRef);
  const afterLoad = useAfterLoad();

  return (
    <>
      {afterLoad && journeyVisible && (
        <Suspense fallback={null}>
          <JourneyCanvas />
        </Suspense>
      )}
      {debug && <DebugHud />}
      <main>
        <div id="journey" ref={journeyRef} className="journey" style={{ '--journey-vh': JOURNEY_VH }}>
          <Hero />
          <SceneCopy />
        </div>
        <Stats />
      </main>
    </>
  );
}
