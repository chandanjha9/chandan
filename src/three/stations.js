// Camera stations laid out through a stylised open-plan workspace.
// One entry per station: hero + eight scenes. `cam` is where the camera sits,
// `look` is what it aims at. Both arrays become CatmullRom curves in CameraRig.
//
// Every leg gets the same share of scroll, so camera legs are kept roughly equal
// in length (~6 units) to keep travel speed even. After moving a station, run
// `npm run check:spacing` — it fails if the longest leg exceeds 1.25× the shortest.
//
// Zones: desk A (hero, scene 1) · board (2, 3) · desk B (4, 5) ·
// backend space (6) · developer desk (7) · sign-off overview (8).
// Placeholder layout for phase 1 — refined as each scene is built.
export const STATIONS = [
  { name: 'Hero',                 cam: [0, 2.6, 9.0],      look: [0, 1, 0] },
  { name: 'Requirement Analysis', cam: [1.4, 1.6, 3.0],    look: [0, 0.9, 0] },
  { name: 'Clarification',        cam: [-4.2, 2.0, 0.8],   look: [-8, 1.4, -3] },
  { name: 'Test Planning',        cam: [-9.6, 0.6, 2.2],   look: [-8.4, 2.2, -3.4] },
  { name: 'Test Case Design',     cam: [-6.4, 3.2, -2.8],  look: [-6, 0.8, -4.4] },
  { name: 'Manual Execution',     cam: [-1.4, 1.6, -6.8],  look: [-5.4, 0.9, -4.8] },
  { name: 'API & Database',       cam: [-1.6, 1.3, -12.6], look: [-1.6, 1.2, -18] },
  { name: 'Defect Tracking',      cam: [3.8, 1.5, -14.6],  look: [5.4, 1.0, -17] },
  { name: 'Retest & Sign-off',    cam: [5.6, 3.6, -9.2],   look: [2.5, 1.0, -16] },
];
