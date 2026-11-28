// Camera stations laid out through a stylised open-plan workspace.
// One entry per station: hero + eight scenes. `cam` is where the camera sits,
// `look` is what it aims at. Both arrays become CatmullRom curves in CameraRig.
// Placeholder layout for phase 1 — refined as each scene is built.
export const STATIONS = [
  { name: 'Hero',                    cam: [0, 2.2, 7],      look: [0, 1, 0] },
  { name: 'Requirement Analysis',    cam: [1.4, 1.7, 3.0],  look: [0, 0.9, 0] },
  { name: 'Clarification',           cam: [-3.4, 2.0, 1.6], look: [-6, 1.4, -2] },
  { name: 'Test Planning',           cam: [-5.2, 0.6, 0.9], look: [-6.4, 2.0, -2.6] },
  { name: 'Test Case Design',        cam: [4, 3.4, -2.4],   look: [4, 0.8, -4] },
  { name: 'Manual Execution',        cam: [6, 1.6, -2.6],   look: [4.8, 0.9, -4.6] },
  { name: 'API & Database',          cam: [4, 1.2, -10],    look: [4, 1, -16] },
  { name: 'Defect Tracking',         cam: [-1.8, 1.4, -10.4], look: [-3, 1, -12] },
  { name: 'Retest & Sign-off',       cam: [0.5, 3.6, -4.5], look: [-1, 1, -13] },
];
