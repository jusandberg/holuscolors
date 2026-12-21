// One topic = one file. `organs` light up on the body map; `path` is where the droplet travels to reach the stop.
// Body-map organs: mouth, esophagus, heart, liver, gallbladder, stomach, pancreas, intestine, colon, lymph, tissues
const G = '#d3a84b', C = '#c86d56', S = '#71836d', B = '#6f91a2';
const P = (x, y, w, h = w, o = {}) => ({ x, y, w, h, r: '50%', bg: G, border: 'none', o: 1, ...o });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: G, border: 'none', o: 0 };
const fill = a => [...a, ...Array(Math.max(0, 10 - a.length)).fill(H)];
const bit = (x, y, w, c) => P(x, y, w, w * 0.8, { r: '42% 58% 50% 46%', bg: c });
const coated = (x, y, w = 28) => P(x, y, w, w, { border: `3px solid ${S}` });
const bundle = (x, y, w = 42) => P(x, y, w, w, { border: `4px solid ${B}` });
const ferry = (x, y) => P(x, y, 40, 40, { bg: '#ead9a6', border: `6px dotted ${B}` });

export default {
  id: 'fat-digestion',
  title: 'What happens to fat when you eat {food}',
  // Pick-a-food: {food}, {bite} and {note} fill in the text; 'food1'/'food2' colour the food pieces in the close-up.
  foods: [
    { name: 'Avocado', food: 'avocado', bite: 'a bite of avocado', note: 'Most of the fat in avocado is monounsaturated, the same main type found in olive oil.', colors: ['#8fa65a', '#5f7a3a'] },
    { name: 'Almonds', food: 'almonds', bite: 'a handful of almonds', note: 'Almonds bring their fat along with fibre and protein, so chewing them well matters.', colors: ['#b9875a', '#e6cfa8'] },
    { name: 'Olive oil', food: 'olive oil', bite: 'food drizzled with olive oil', note: 'Olive oil is almost all fat, mostly the monounsaturated kind.', colors: ['#c9b84a', '#9aa64e'] },
    { name: 'Salmon', food: 'salmon', bite: 'a bite of salmon', note: 'Salmon carries omega-3 fats along with protein.', colors: ['#e98f6f', '#f3b39b'] },
    { name: 'Cheese', food: 'cheese', bite: 'a piece of cheese', note: 'Cheese carries mostly saturated fat along with protein and calcium.', colors: ['#f0cf6b', '#e8b84a'] }
  ],
  stops: [
    { short: 'Mouth', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'],
      title: 'You eat {bite}. Let’s follow it.',
      body: 'Chewing breaks the food into smaller pieces and mixes it with saliva. The fat is still in big drops at this point.',
      analogy: '{note}',
      lensCaption: 'One big fat drop among food pieces', scene: 'none',
      path: [[250, 122]],
      lens: fill([P(50, 52, 96), bit(24, 28, 30, 'food1'), bit(76, 26, 26, 'food2'), bit(22, 74, 28, 'food2'), bit(78, 74, 32, 'food1'), bit(50, 16, 18, 'food1')]) },
    { short: 'Stomach', view: 'gut', place: 'Stomach', organs: ['stomach', 'esophagus'], label: [334, 318, 'start'],
      title: 'The stomach mixes and holds.',
      body: 'Your stomach churns food into a soft mix and lets it out a little at a time. Very little fat is broken down here, which is one reason a meal with fat keeps you full longer.',
      analogy: 'Like a blender on low, with a door that opens a little at a time.',
      lensCaption: 'Drops get churned and mixed', scene: 'swirl',
      path: [[250, 140], [250, 180], [251, 230], [257, 265], [272, 292], [290, 314]],
      lens: fill([P(46, 46, 74), P(68, 64, 38), P(32, 68, 28), bit(22, 32, 16, 'food1'), bit(78, 32, 14, 'food2')]) },
    { short: 'Bile', view: 'gut', place: 'Liver + gallbladder', organs: ['gallbladder', 'liver'], label: [196, 336, 'end'],
      title: 'Bile breaks up the big drops.',
      body: 'When fat reaches the small intestine, your gallbladder squeezes out bile, which is made by the liver. Bile splits one big drop into lots of tiny ones.',
      analogy: 'Like dish soap on a greasy pan.',
      lensCaption: 'Many tiny drops, coated in bile', scene: 'none',
      path: [[266, 345], [240, 350], [221, 356]],
      lens: fill([[30, 30], [52, 22], [72, 34], [24, 52], [46, 48], [70, 56], [32, 72], [54, 76], [76, 76]].map(([x, y]) => coated(x, y))) },
    { short: 'Enzymes', view: 'gut', place: 'Pancreas', organs: ['pancreas'], label: [322, 364, 'start'],
      title: 'Enzymes cut fat into pieces.',
      body: 'Your pancreas sends in enzymes called lipase. They cut fat into smaller pieces the body can absorb. All those tiny drops give them more surface to work on.',
      analogy: 'Like scissors cutting a long chain into short pieces.',
      lensCaption: 'Enzymes snip the drops apart', scene: 'none',
      path: [[217, 372], [238, 361]],
      lens: fill([coated(28, 32, 24), coated(60, 24, 24), coated(40, 58, 24), coated(74, 56, 24), coated(52, 82, 22),
        P(42, 32, 16, 10, { r: '6px', bg: C }), P(72, 38, 16, 10, { r: '6px', bg: C }), P(28, 62, 16, 10, { r: '6px', bg: C }),
        P(56, 62, 22, 6, { r: '3px' }), P(70, 72, 22, 6, { r: '3px' })]) },
    { short: 'Small intestine', view: 'gut', place: 'Small intestine', organs: ['intestine'], label: [322, 420, 'start'],
      title: 'Tiny carriers bring the pieces to the wall.',
      body: 'Bile gathers the pieces into tiny bubbles. These carry them through the watery gut to the lining, where they can be absorbed.',
      analogy: 'Like ferries carrying cargo to shore.',
      lensCaption: 'Carriers heading to the gut lining', scene: 'villi',
      path: [[250, 392], [284, 402], [272, 415], [240, 417], [219, 430], [232, 439], [254, 437]],
      lens: fill([ferry(24, 26), ferry(50, 20), ferry(76, 28), ferry(36, 46), ferry(64, 48)]) },
    { short: 'Gut lining', view: 'gut', place: 'Small intestine lining', organs: ['intestine'], label: [322, 450, 'start'],
      title: 'The pieces are repacked for travel.',
      body: 'Inside the gut lining, the pieces are put back together and packed into travel bundles called chylomicrons.',
      analogy: 'Like unpacking a delivery and repacking it into bigger boxes for the road.',
      lensCaption: 'Pieces rebuilt into travel bundles', scene: 'villi',
      path: [[276, 438], [284, 446]],
      lens: fill([bundle(34, 76, 40), bundle(66, 78, 40), P(48, 66, 12), P(52, 86, 12), P(22, 88, 10), ferry(30, 30), ferry(70, 34)]) },
    { short: 'Lymph', view: 'gut', place: 'Lymph system', organs: ['lymph'], label: [226, 330, 'end'],
      title: 'Fat takes a side road.',
      body: 'These bundles are too big to slip into the small blood vessels in the gut. They travel through the lymph system first, then join the blood near the heart.',
      analogy: 'Like a wide truck taking the highway instead of side streets.',
      lensCaption: 'Bundles flowing through lymph', scene: 'vessel',
      path: [[264, 440], [250, 430], [240, 400], [238, 360], [237, 330]],
      lens: fill([bundle(16, 50), bundle(40, 46), bundle(62, 52), bundle(86, 48)]) },
    { short: 'Your body', place: 'Muscles + tissues', organs: ['heart', 'tissues'], label: [92, 300, 'end'],
      title: 'Fat is delivered where it’s needed.',
      body: 'Muscles and other tissues take what they need for energy and to build cells. The rest is stored for later.',
      lensCaption: 'A muscle cell taking in fat for energy', scene: 'muscle',
      path: [[237, 280], [238, 240], [252, 216], [268, 226], [230, 232], [180, 244], [140, 290], [126, 340]],
      lens: fill([bundle(24, 40, 40), P(50, 48, 16), P(60, 34, 16), P(64, 60, 16), P(80, 28, 10, 10, { bg: C }), P(86, 50, 10, 10, { bg: C }), P(78, 72, 10, 10, { bg: C })]) }
  ],
  sources: [
    { label: 'NCBI Bookshelf: Physiology, Nutrient Absorption', url: 'https://www.ncbi.nlm.nih.gov/books/NBK597379/' },
    { label: 'OpenStax Anatomy & Physiology 2e: Chemical Digestion and Absorption', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/23-7-chemical-digestion-and-absorption-a-closer-look' }
  ],
  scope: 'A simplified picture of a typical healthy-adult pathway, for conversation. Most long-chain fats follow the lymph route shown here; shorter-chain fats can go more directly into the blood.'
};
