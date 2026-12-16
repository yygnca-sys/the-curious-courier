// Level definitions: stations, palettes and the authored difference list.
// Coordinates live in each scene's 800x600 viewBox. `altX/altY` is where the
// changed thing sits on the altered panel when it moved instead of vanishing.
export const LEVELS = [
  {
    id: 'mushroom',
    station: 'Station 01',
    title: 'Mushroom Mailroom',
    difficulty: 'Easy',
    parSeconds: 150,
    differences: [
      { id: 'roof-spot', x: 585, y: 168, r: 52, label: 'An extra spot grew on the mushroom roof' },
      { id: 'bowtie', x: 196, y: 500, r: 46, label: "The frog postmaster swapped his bow tie" },
      { id: 'vane', x: 400, y: 58, r: 48, label: 'The weather vane points the other way' },
      { id: 'snail', x: 648, y: 478, r: 54, label: "The snail courier's shell spirals backwards" },
      { id: 'stamp', x: 618, y: 308, r: 48, label: 'The heart stamp became a star stamp' },
      { id: 'lantern', x: 118, y: 252, r: 50, label: 'A hanging lantern vanished' },
      { id: 'flowerpot', x: 292, y: 528, altX: 508, altY: 528, r: 50, label: 'The flowerpot hopped across the doorstep' },
      { id: 'mailflag', x: 104, y: 428, r: 50, label: 'The mailbox flag dropped' },
      { id: 'ladybug', x: 706, y: 372, r: 48, label: 'A ladybug landed on the big leaf' },
    ],
  },
  {
    id: 'cloud',
    station: 'Station 02',
    title: 'Cloud Harbor',
    difficulty: 'Medium',
    parSeconds: 180,
    differences: [
      { id: 'balloon', x: 168, y: 158, r: 62, label: "The mail balloon's stripe changed colour" },
      { id: 'clock', x: 402, y: 232, r: 54, label: 'The harbor clock jumped two hours' },
      { id: 'monocle', x: 628, y: 352, r: 50, label: 'Captain Owl lost his monocle' },
      { id: 'parcels', x: 292, y: 436, r: 54, label: 'One hanging parcel is missing' },
      { id: 'emblem', x: 528, y: 168, r: 50, label: 'The moon emblem turned into a sun' },
      { id: 'propeller', x: 738, y: 500, r: 54, label: 'The little airship lost a propeller blade' },
      { id: 'windsock', x: 104, y: 330, r: 52, label: 'The windsock flipped direction' },
      { id: 'pipe', x: 498, y: 442, r: 50, label: 'The brass pipe grew an extra elbow' },
      { id: 'cloudlet', x: 262, y: 84, altX: 566, altY: 84, r: 54, label: 'A small cloud drifted across the sky' },
      { id: 'anchor', x: 540, y: 482, r: 42, label: 'The anchor became a dangling key' },
    ],
  },
  {
    id: 'reef',
    station: 'Station 03',
    title: 'Midnight Reef Express',
    difficulty: 'Hard',
    parSeconds: 210,
    differences: [
      { id: 'portholes', x: 232, y: 424, r: 72, label: 'The submarine lost a porthole' },
      { id: 'octohat', x: 428, y: 286, r: 52, label: "The octopus clerk's hat changed colour" },
      { id: 'jelly', x: 656, y: 196, r: 70, label: 'The jellyfish is missing a tentacle' },
      { id: 'chest', x: 616, y: 500, r: 56, label: 'The treasure chest snapped shut' },
      { id: 'seahorse', x: 118, y: 292, r: 52, label: 'The seahorse turned around' },
      { id: 'pearl', x: 332, y: 518, r: 52, label: 'The pearl vanished from the clam' },
      { id: 'seal', x: 522, y: 414, r: 50, label: 'The envelope seal changed shape' },
      { id: 'coral', x: 104, y: 472, r: 64, label: 'The coral grew an extra fork' },
      { id: 'gauge', x: 704, y: 332, r: 50, label: 'The pressure gauge needle swung' },
      { id: 'starfish', x: 462, y: 544, altX: 150, altY: 544, r: 50, label: 'The starfish crawled to another rock' },
      { id: 'glowshroom', x: 262, y: 196, r: 52, label: 'A glow mushroom turned pink' },
    ],
  },
];

export const SCORE = { find: 100, comboStep: 25, miss: -40, hint: -60, secondBonus: 2 };
