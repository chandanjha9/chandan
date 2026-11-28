// Single source of truth for journey scroll progress.
//
// The page uses native document scroll (no scroll hijacking). The #journey
// section is a tall spacer; its scroll progress 0→1 is the "offset" that the
// camera rig, scene timelines and (later) GSAP ScrollTrigger all read.
import scenes from '../data/scenes.json';

/** Journey length in viewport heights. Each scene ≈ 1.5 viewports of scroll. */
export const JOURNEY_VH = 14;

/** Hero range followed by the eight scene ranges from scenes.json. */
export const STATION_RANGES = [[0, scenes[0].range[0]], ...scenes.map((s) => s.range)];
export const STATION_COUNT = STATION_RANGES.length; // 9

/** Fraction of each scene's range spent travelling in from the previous station. */
export const TRAVEL_SHARE = 0.35;

export const journey = { offset: 0, station: 0 };

const listeners = new Set();
let el = null;
let top = 0;
let length = 1;

const clamp01 = (v) => Math.min(1, Math.max(0, v));

export function stationAt(offset) {
  for (let i = STATION_COUNT - 1; i >= 0; i--) {
    if (offset >= STATION_RANGES[i][0]) return i;
  }
  return 0;
}

/** Normalised 0→1 progress within a station's range. Reverses cleanly. */
export function stationProgress(offset, index) {
  const [a, b] = STATION_RANGES[index];
  return clamp01((offset - a) / (b - a));
}

function update() {
  if (!el) return;
  journey.offset = clamp01((window.scrollY - top) / length);
  const s = stationAt(journey.offset);
  if (s !== journey.station) {
    journey.station = s;
    listeners.forEach((fn) => fn(s));
  }
}

function measure() {
  if (!el) return;
  top = el.getBoundingClientRect().top + window.scrollY;
  length = Math.max(1, el.offsetHeight - window.innerHeight);
  update();
}

export function attachJourney(node) {
  el = node;
  measure();
  const ro = new ResizeObserver(measure);
  ro.observe(node);
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', measure);
  return () => {
    ro.disconnect();
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', measure);
    el = null;
  };
}

export function subscribeStation(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Scroll the page so the camera is settled at a station. */
export function scrollToStation(index) {
  const [a, b] = STATION_RANGES[index];
  const target = index === 0 ? 0 : a + (b - a) * (TRAVEL_SHARE + 0.05);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: top + target * length, behavior: reduce ? 'auto' : 'smooth' });
}
