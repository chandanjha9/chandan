import { useEffect, useState } from 'react';

/**
 * Becomes true once the page has loaded and the main thread is idle, so the 3D
 * chunk never competes with the hero text and fonts for first paint.
 */
export function useAfterLoad(timeout = 1500) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let idleId;
    let timer;
    const go = () => {
      if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(() => setReady(true), { timeout });
      else timer = window.setTimeout(() => setReady(true), 200);
    };
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => {
      window.removeEventListener('load', go);
      if (idleId) window.cancelIdleCallback(idleId);
      if (timer) window.clearTimeout(timer);
    };
  }, [timeout]);
  return ready;
}
