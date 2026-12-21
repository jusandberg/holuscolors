const T = '#6f91a2', K = '#d3a84b';
const bead = (x, y, w = 14, bg = T, o = {}) => ({ x, y, w, h: w, r: '50%', bg, border: '2px solid #fff', o: 1, ...o });
const key = (x, y) => ({ x, y, w: 22, h: 9, r: '999px', bg: K, border: 'none', o: 1 });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const row = (x, y, n, dx = 9) => Array.from({ length: n }, (_, k) => bead(x + k * dx, y + (k % 2 ? 3 : -3)));
const piece = (x, y, w, h, bg) => ({ x, y, w, h, r: '42% 58% 50% 46%', bg, border: 'none', o: 1 });
const GUT = [[262, 374], [284, 390], [270, 404], [236, 404], [214, 414], [228, 428], [252, 428], [286, 440], [282, 456], [240, 456]];

export default {
  id: 'blood-sugar',
  title: 'What happens to your blood sugar after {food}',
  token: T,
  // Simplified, typical curve shapes (mmol/L) for an adult without diabetes. Not measured data.
  curve: { min: 4, max: 9, base: 5 },
  foods: [
    { id: 'juice', name: 'Juice', food: 'a glass of apple juice', bite: 'a glass of apple juice', note: 'Juice has the fruit’s sugar but almost none of its fibre.', colors: ['#f0a85a', '#f3c78a'],
      curve: [[0, 5], [15, 6.9], [30, 8.3], [45, 7.6], [60, 6.2], [90, 4.6], [120, 4.8], [180, 5]] },
    { id: 'apple', name: 'Apple', food: 'an apple', bite: 'an apple', note: 'A whole apple has about the same sugar as a small glass of juice, plus its fibre.', colors: ['#c86d56', '#8fa65a'],
      curve: [[0, 5], [15, 5.5], [30, 6.3], [45, 6.6], [60, 6.4], [90, 5.7], [120, 5.2], [180, 5]] },
    { id: 'jam', name: 'Toast + jam', food: 'toast with jam', bite: 'white toast with jam', note: 'White toast is mostly starch, and jam adds sugar. There’s little fibre, fat or protein.', colors: ['#e6cfa8', '#b04a4a'],
      curve: [[0, 5], [15, 6.3], [30, 7.8], [45, 7.9], [60, 7.0], [90, 5.6], [120, 5.0], [180, 5]] },
    { id: 'pb', name: 'Toast + peanut butter', food: 'toast with peanut butter', bite: 'white toast with peanut butter', note: 'The same toast, now with the fat and protein in peanut butter.', colors: ['#e6cfa8', '#b9875a'],
      curve: [[0, 5], [15, 5.5], [30, 6.4], [45, 6.8], [60, 6.7], [90, 6.0], [120, 5.5], [180, 5.1]] }
  ],
  stops: [
    { short: 'The meal', curveT: 0, place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'chain',
      title: 'You have {bite}. Let’s follow the sugar.',
      body: 'Most of the carbohydrate in a meal ends up as glucose, the sugar your body uses for fuel. How fast it gets there depends on what else is on the plate.',
      analogy: '{note}',
      lensCaption: 'Sugars and starches in the food', scene: 'none',
      path: [[250, 122]],
      lens: pad([...row(22, 30, 4), ...row(50, 58, 3), piece(28, 74, 26, 20, 'food1'), piece(78, 30, 24, 20, 'food2'), piece(78, 78, 26, 20, 'food1'), bead(16, 54)]) },
    { short: 'Stomach', curveT: 12,
      variants: {
        juice: { title: 'Juice leaves the stomach fast.', body: 'A drink with no fibre, fat or protein passes through the stomach within minutes, so its sugar reaches the small intestine almost all at once.' },
        apple: { title: 'The apple’s fibre slows things down.', body: 'Chewing a whole apple takes time, and its fibre keeps it in the stomach longer than juice. The sugar leaves in a slower stream.' },
        jam: { title: 'Toast and jam move along quickly.', body: 'White toast and jam are soft, low in fibre and easy to break down, so they leave the stomach fairly quickly.' },
        pb: { title: 'Peanut butter keeps toast in the stomach longer.', body: 'Fat and protein slow how fast the stomach empties. The same toast now releases its sugar more gradually.' }
      }, place: 'Stomach', organs: ['stomach', 'esophagus'], label: [334, 318, 'start'], view: 'gut', form: 'chain',
      title: 'The stomach sets the pace.',
      body: 'The stomach releases food into the small intestine a little at a time. Fibre, protein and fat keep food here longer, which slows how fast sugar reaches the blood.',
      analogy: 'Like a tap: some meals open it wide, others keep it at a trickle.',
      lensCaption: 'Food churning and leaving slowly', scene: 'swirl',
      path: [[250, 140], [250, 180], [251, 230], [257, 265], [272, 292], [290, 314]],
      lens: pad([...row(26, 36, 4), ...row(44, 64, 3), piece(30, 72, 20, 16, 'food1'), piece(74, 30, 18, 14, 'food2'), bead(70, 50)]) },
    { short: 'Into the blood', curveT: 35,
      variants: {
        juice: { title: 'Blood sugar rises fast and high.', body: 'Sugar from juice is absorbed quickly, so blood sugar climbs steeply and often peaks around 30 minutes after drinking.' },
        apple: { title: 'Blood sugar rises gently.', body: 'Sugar from the apple arrives more slowly, so the rise is lower and more spread out than with juice.' },
        jam: { title: 'Blood sugar climbs quickly.', body: 'The starch in white toast breaks down into glucose fast, and the jam adds sugar on top, so blood sugar climbs quickly.' },
        pb: { title: 'Blood sugar rises more slowly.', body: 'With fat and protein along, glucose trickles in over a longer time, so the peak is lower and comes later.' }
      }, place: 'Small intestine', organs: ['intestine'], label: [322, 420, 'start'], view: 'gut', form: 'single',
      title: 'Glucose moves into the blood.',
      body: 'Carbohydrates are broken down into single sugars and absorbed through the gut lining. Blood sugar usually starts to rise within 15 to 30 minutes of eating.',
      lensCaption: 'Glucose crossing the gut lining', scene: 'villi',
      path: [[262, 338], ...GUT],
      lens: pad([[18, 22], [38, 18], [58, 24], [80, 20], [28, 40], [50, 42], [72, 40], [20, 60], [44, 58], [66, 62], [86, 58], [34, 80]].map(([x, y]) => bead(x, y, 16))) },
    { short: 'Insulin', curveT: 50, place: 'Pancreas', organs: ['pancreas'], label: [322, 364, 'start'], view: 'gut', form: 'single',
      title: 'The pancreas sends out insulin.',
      body: 'Cells in the pancreas sense the rise in blood sugar and release insulin into the blood. Insulin is the signal that tells cells to take glucose in.',
      analogy: 'Like a thermostat that switches on when the room warms up.',
      lensCaption: 'Insulin (gold) joining glucose in the blood', scene: 'blood',
      path: [[256, 392], [270, 370], [282, 356]],
      lens: pad([bead(14, 44, 16), bead(30, 56, 16), bead(46, 44, 16), bead(62, 56, 16), bead(78, 44, 16), bead(90, 58, 14), key(22, 64), key(54, 38), key(70, 66), key(38, 36)]) },
    { short: 'Muscles', curveT: 90, place: 'Muscles', organs: ['tissues', 'heart'], label: [92, 300, 'end'], form: 'single',
      title: 'Insulin opens the cell doors.',
      body: 'Insulin helps muscle and fat cells take glucose in. Muscles use it for energy or store it for later. Moving after a meal, even a short walk, helps muscles take up more.',
      analogy: 'Insulin works like a key that opens the cell door.',
      lensCaption: 'A muscle cell taking in glucose', scene: 'muscle',
      path: [[262, 330], [256, 280], [264, 226], [230, 232], [180, 244], [140, 290], [126, 340]],
      lens: pad([bead(16, 40, 16), bead(24, 62, 16), key(14, 52), bead(50, 50, 14), bead(62, 36, 14), bead(68, 62, 14), bead(82, 46, 14)]) },
    { short: 'Liver', curveT: 120, place: 'Liver', organs: ['liver'], label: [174, 278, 'end'], view: 'gut', form: 'single',
      title: 'The liver stores the extra.',
      body: 'The liver packs extra glucose away as glycogen. Between meals and overnight, it releases glucose back into the blood to keep levels steady.',
      analogy: 'Like a pantry that stocks up after a meal and hands out supplies between meals.',
      lensCaption: 'Glucose being packed into a glycogen store', scene: 'blood',
      path: [[140, 290], [180, 260], [212, 276], [228, 290]],
      lens: pad([bead(14, 46, 16), bead(30, 54, 16), key(22, 64),
        ...[[66, 42], [78, 42], [72, 51], [60, 51], [84, 51], [66, 60], [78, 60], [72, 33]].map(([x, y]) => bead(x, y, 13))]) },
    { short: 'Back to steady', curveT: 180,
      variants: {
        juice: { body: 'Within two to three hours, blood sugar returns to where it started. After a fast spike it can briefly dip below that, which some people notice as hunger or tiredness.' }
      }, place: 'Brain', organs: ['brain'], label: [302, 68, 'start'], form: 'single',
      title: 'Blood sugar settles back down.',
      body: 'Within two to three hours, blood sugar returns close to where it started. The brain runs on glucose all day, so a steady supply matters.',
      lensCaption: 'A steady trickle of glucose reaching the brain', scene: 'none',
      path: [[236, 260], [250, 200], [250, 150], [250, 66]],
      lens: pad([bead(20, 50, 14), bead(40, 50, 14), bead(60, 50, 14), bead(80, 50, 14)]) }
  ],
  sources: [
    { label: 'Diabetes Canada: Glycemic index', url: 'https://www.diabetes.ca/nutrition---fitness/the-glycemic-index' },
    { label: 'NCBI Bookshelf: Physiology, Insulin', url: 'https://www.ncbi.nlm.nih.gov/books/NBK535395/' }
  ],
  scope: 'A simplified picture for a typical adult without diabetes, for conversation. Timing and size of the rise vary from person to person and meal to meal.'
};
