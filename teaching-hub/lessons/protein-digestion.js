// Protein journey. Amino acids shown as beads in four colours: proteins are built from about 20 kinds.
const AA = ['#c86d56', '#6f91a2', '#d3a84b', '#71836d'];
const bead = (x, y, k, w = 14, o = {}) => ({ x, y, w, h: w, r: '50%', bg: AA[k % 4], border: '2px solid #fff', o: 1, ...o });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: AA[0], border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const clump = (x, y, s) => [[-5, -4], [4, -5], [6, 3], [-3, 5]].map(([dx, dy], k) => bead(x + dx, y + dy, k + s));
const row = (x, y, n, s, dx = 9) => Array.from({ length: n }, (_, k) => bead(x + k * dx, y + (k % 2 ? 3 : -3), k + s));

export default {
  id: 'protein-digestion',
  title: 'What happens to protein when you eat {food}',
  token: '#c86d56',
  foods: [
    { name: 'Eggs', food: 'an egg', bite: 'an egg', note: 'One large egg has about 6 grams of protein.', colors: ['#f0cf6b', '#f6f1e4'] },
    { name: 'Chicken', food: 'chicken', bite: 'a piece of chicken', note: 'Chicken is a lean source of complete protein.', colors: ['#e6c7a4', '#c9a07a'] },
    { name: 'Greek yogurt', food: 'Greek yogurt', bite: 'a spoonful of Greek yogurt', note: 'Greek yogurt is strained, so it has more protein than regular yogurt.', colors: ['#f6f1e4', '#e3dccb'] },
    { name: 'Tofu', food: 'tofu', bite: 'a piece of tofu', note: 'Tofu is made from soybeans and has all the essential amino acids.', colors: ['#efe6cf', '#d8cba8'] },
    { name: 'Lentils', food: 'lentils', bite: 'a spoonful of lentils', note: 'Lentils bring protein together with fibre and starch.', colors: ['#c86d56', '#9a5d50'] }
  ],
  stops: [
    { short: 'Mouth', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'folded',
      title: 'You eat {bite}. Let’s follow it.',
      body: 'Chewing breaks the food into smaller pieces so the stomach can work on it. The protein itself isn’t broken down in the mouth.',
      analogy: '{note}',
      lensCaption: 'Proteins are folded-up chains of amino acids', scene: 'none',
      path: [[250, 122]],
      lens: pad([...clump(32, 34, 0), ...clump(66, 62, 1), { x: 74, y: 28, w: 26, h: 20, r: '42% 58% 50% 46%', bg: 'food1', border: 'none', o: 1 }, { x: 26, y: 74, w: 28, h: 22, r: '42% 58% 50% 46%', bg: 'food2', border: 'none', o: 1 }]) },
    { short: 'Stomach', place: 'Stomach', organs: ['stomach', 'esophagus'], label: [334, 318, 'start'], view: 'gut', form: 'chain',
      title: 'Acid unfolds, pepsin starts cutting.',
      body: 'Stomach acid unfolds proteins so enzymes can reach them. An enzyme called pepsin then starts cutting the long chains into shorter ones.',
      analogy: 'Like untangling a ball of yarn before cutting it.',
      lensCaption: 'Folded proteins straightening out', scene: 'swirl',
      path: [[250, 140], [250, 180], [251, 230], [257, 265], [272, 292], [290, 314]],
      lens: pad([...row(18, 36, 4, 0, 10), ...row(46, 62, 4, 1, 10), { x: 74, y: 28, w: 16, h: 12, r: '42% 58% 50% 46%', bg: 'food1', border: 'none', o: 1 }, { x: 26, y: 78, w: 18, h: 14, r: '42% 58% 50% 46%', bg: 'food2', border: 'none', o: 1 }]) },
    { short: 'Pancreas', place: 'Pancreas', organs: ['pancreas'], label: [322, 364, 'start'], view: 'gut', form: 'short',
      title: 'More enzymes cut the chains short.',
      body: 'In the small intestine, the pancreas adds more enzymes, including one called trypsin. They cut the chains into much shorter pieces.',
      analogy: 'Like cutting a bead necklace into short strands.',
      lensCaption: 'Chains cut into short pieces', scene: 'none',
      path: [[262, 346], [240, 350], [220, 364], [240, 361]],
      lens: pad([...row(20, 28, 2, 0), ...row(62, 24, 2, 2), ...row(38, 50, 2, 1), ...row(70, 52, 2, 3), ...row(22, 74, 2, 2), ...row(58, 78, 2, 0)]) },
    { short: 'Small intestine', place: 'Small intestine', organs: ['intestine'], label: [322, 420, 'start'], view: 'gut', form: 'single',
      title: 'Amino acids pass into the blood.',
      body: 'Enzymes on the gut lining finish the job. Single amino acids and very small pieces pass through the lining into the blood.',
      analogy: 'Building blocks small enough to get through the door.',
      lensCaption: 'Single amino acids moving through the gut lining', scene: 'villi',
      path: [[250, 392], [284, 402], [272, 415], [240, 417], [219, 430], [232, 439], [254, 437], [282, 440], [280, 456], [240, 454], [222, 462], [232, 475], [262, 474]],
      lens: pad([[18, 22], [38, 18], [58, 24], [80, 20], [28, 40], [50, 42], [72, 40], [20, 60], [44, 58], [66, 62], [86, 58], [34, 80]].map(([x, y], k) => bead(x, y, k, 16))) },
    { short: 'Liver', place: 'Liver', organs: ['liver'], label: [174, 278, 'end'], view: 'gut', form: 'single',
      title: 'The liver checks in first.',
      body: 'Blood from the gut goes to the liver first. The liver uses some amino acids to make its own proteins and sends the rest out to the body.',
      analogy: 'Like a sorting centre that keeps what it needs and ships the rest.',
      lensCaption: 'Amino acids travelling in the blood', scene: 'blood',
      path: [[238, 380], [237, 340], [234, 306], [228, 290]],
      lens: pad([[14, 44], [28, 54], [42, 44], [56, 54], [70, 44], [84, 54], [20, 62], [62, 38]].map(([x, y], k) => bead(x, y, k, 15))) },
    { short: 'Your body', place: 'Muscles + tissues', organs: ['heart', 'tissues'], label: [92, 300, 'end'], form: 'single',
      title: 'Cells build with the pieces.',
      body: 'Cells link amino acids back together to repair muscle and make skin, hair, enzymes and hormones. The body has no dedicated protein store, so it relies on a steady supply from food.',
      analogy: 'Like using the same beads to string a brand new necklace.',
      lensCaption: 'A muscle cell building new protein', scene: 'muscle',
      path: [[234, 270], [252, 236], [266, 222], [230, 232], [180, 244], [140, 290], [126, 340]],
      lens: pad([bead(18, 36, 0), bead(16, 62, 1), ...row(40, 50, 6, 2, 9)]) }
  ],
  sources: [
    { label: 'OpenStax Anatomy & Physiology 2e: Chemical Digestion and Absorption', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/23-7-chemical-digestion-and-absorption-a-closer-look' },
    { label: 'NCBI Bookshelf: Biochemistry, Protein Digestion', url: 'https://www.ncbi.nlm.nih.gov/books/NBK544242/' }
  ],
  scope: 'A simplified picture of a typical healthy-adult pathway, for conversation.'
};
