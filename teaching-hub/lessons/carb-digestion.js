// Carbohydrate journey. Same format as fat-digestion.js; `form` sets the traveller's shape, `view` zooms the map.
const T = '#6f91a2';
const bead = (x, y, w = 14, bg = T, o = {}) => ({ x, y, w, h: w, r: '50%', bg, border: '2px solid #fff', o: 1, ...o });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const row = (x, y, n, dx = 9, dy = 3) => Array.from({ length: n }, (_, k) => bead(x + k * dx, y + (k % 2 ? dy : -dy)));
const piece = (x, y, w, h, bg) => ({ x, y, w, h, r: '42% 58% 50% 46%', bg, border: 'none', o: 1 });

export default {
  id: 'carb-digestion',
  title: 'What happens to carbohydrates when you eat {food}',
  token: T,
  foods: [
    { name: 'Oats', food: 'oats', bite: 'a bowl of oats', note: 'Oats bring starch along with a soluble fibre called beta-glucan.', colors: ['#d8c39a', '#b89f6e'] },
    { name: 'Banana', food: 'a banana', bite: 'a banana', note: 'A banana brings natural sugars, starch and some fibre.', colors: ['#f0cf6b', '#c9a94a'] },
    { name: 'Whole-grain bread', food: 'bread', bite: 'a slice of whole-grain bread', note: 'Whole-grain bread carries starch together with the fibre from the whole grain.', colors: ['#b9875a', '#e6cfa8'] },
    { name: 'Lentils', food: 'lentils', bite: 'a spoonful of lentils', note: 'Lentils carry starch, fibre and protein together, which slows digestion down.', colors: ['#c86d56', '#9a5d50'] },
    { name: 'Rice', food: 'rice', bite: 'a scoop of rice', note: 'Rice is mostly starch. Brown rice keeps more of its fibre than white rice.', colors: ['#e8dcc0', '#cbb88f'] }
  ],
  stops: [
    { short: 'Mouth', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'chain',
      title: 'You eat {bite}. Let’s follow it.',
      body: 'As you chew, an enzyme in saliva called amylase starts cutting starch into shorter chains. Starch is just a long chain of sugars linked together.',
      analogy: '{note}',
      lensCaption: 'Long starch chains next to pieces of food', scene: 'none',
      path: [[250, 122]],
      lens: pad([...row(20, 30, 4), ...row(48, 56, 4), piece(26, 74, 28, 22, 'food1'), piece(78, 26, 24, 20, 'food2'), piece(80, 78, 26, 20, 'food1'), ...row(14, 52, 1)]) },
    { short: 'Stomach', place: 'Stomach', organs: ['stomach', 'esophagus'], label: [334, 318, 'start'], view: 'gut', form: 'chain',
      title: 'The stomach mixes and holds.',
      body: 'Stomach acid switches off the saliva enzyme, so starch digestion pauses here. The stomach churns food and lets it out slowly. Fibre, protein and fat in the meal slow this down even more.',
      analogy: 'Like a waiting room that lets a few people through at a time.',
      lensCaption: 'Chains churning in the stomach', scene: 'swirl',
      path: [[250, 140], [250, 180], [251, 230], [257, 265], [272, 292], [290, 314]],
      lens: pad([...row(26, 34, 4, 9, 4), ...row(44, 64, 4, 9, 4), piece(30, 72, 20, 16, 'food1'), piece(74, 30, 18, 14, 'food2'), ...row(60, 46, 2)]) },
    { short: 'Pancreas', place: 'Pancreas', organs: ['pancreas'], label: [322, 364, 'start'], view: 'gut', form: 'short',
      title: 'More enzymes cut the chains short.',
      body: 'Once food reaches the small intestine, the pancreas sends in more amylase. It cuts the remaining starch into pieces only two or three sugars long.',
      analogy: 'Like cutting a pearl necklace into short pieces.',
      lensCaption: 'Long chains snipped into short pieces', scene: 'none',
      path: [[262, 346], [240, 350], [220, 364], [240, 361]],
      lens: pad([...row(22, 28, 2), ...row(62, 24, 2), ...row(38, 50, 2), ...row(70, 52, 2), ...row(24, 74, 2), ...row(58, 78, 2)]) },
    { short: 'Small intestine', place: 'Small intestine', organs: ['intestine'], label: [322, 420, 'start'], view: 'gut', form: 'single',
      title: 'Single sugars pass into the blood.',
      body: 'Enzymes on the gut lining finish the job, splitting the short pieces into single sugars like glucose. Only single sugars are small enough to pass through the lining into the blood.',
      analogy: 'Like a door that only fits one person at a time.',
      lensCaption: 'Single glucose units moving through the gut lining', scene: 'villi',
      path: [[250, 392], [284, 402], [272, 415], [240, 417], [219, 430], [232, 439], [254, 437], [282, 440], [280, 456], [240, 454], [222, 462], [232, 475], [262, 474]],
      lens: pad([[18, 22], [38, 18], [58, 24], [80, 20], [28, 40], [50, 42], [72, 40], [20, 60], [44, 58], [66, 62], [86, 58], [34, 80]].map(([x, y]) => bead(x, y, 16))) },
    { short: 'Fibre', place: 'Large intestine', organs: ['colon'], label: [330, 440, 'start'], view: 'gut', form: 'strand',
      title: 'Meanwhile, fibre keeps going.',
      body: 'Our own enzymes can’t break fibre down, so it moves on to the large intestine. Gut bacteria there feed on it and make compounds that help keep the gut lining healthy.',
      analogy: 'Fibre is food for your gut bacteria.',
      lensCaption: 'Fibre strands with gut bacteria feeding on them', scene: 'colon',
      path: [[222, 478], [195, 470], [195, 420], [198, 392], [214, 384], [250, 386]],
      lens: pad([
        { x: 30, y: 30, w: 70, h: 12, r: '999px', bg: '#71836d', border: 'none', o: 1 }, { x: 64, y: 52, w: 76, h: 12, r: '999px', bg: '#8fa48a', border: 'none', o: 1 }, { x: 36, y: 74, w: 64, h: 12, r: '999px', bg: '#71836d', border: 'none', o: 1 },
        ...[[18, 44], [52, 36], [80, 32], [26, 60], [50, 66], [82, 72], [62, 86], [16, 86]].map(([x, y], k) => ({ x, y, w: 16, h: 10, r: '999px', bg: k % 2 ? '#c86d56' : '#6f91a2', border: 'none', o: 1 })),
        bead(44, 50, 10, T, { o: 0 })
      ]) },
    { short: 'Liver', place: 'Liver', organs: ['liver'], label: [174, 278, 'end'], view: 'gut', form: 'single',
      title: 'The liver gets the first share.',
      body: 'Blood from the gut goes to the liver first. The liver keeps some glucose as a store called glycogen and sends the rest out to the body.',
      analogy: 'Like a pantry that stocks up after a meal and hands out supplies between meals.',
      lensCaption: 'Glucose in the blood, some packed into a glycogen store', scene: 'blood',
      path: [[238, 380], [237, 340], [234, 306], [228, 290]],
      lens: pad([bead(14, 46, 16), bead(30, 54, 16), bead(46, 44, 16), bead(14, 60, 16, T, { o: 0 }),
        ...[[70, 42], [80, 42], [75, 50], [65, 50], [85, 50], [70, 58], [80, 58], [75, 34]].map(([x, y]) => bead(x, y, 13))]) },
    { short: 'Your body', place: 'Muscles + brain', organs: ['heart', 'tissues', 'pancreas'], label: [92, 300, 'end'], form: 'single',
      title: 'Your cells use glucose for energy.',
      body: 'As glucose rises in the blood, the pancreas releases insulin. Insulin helps muscle and other cells take glucose in to use for energy. The brain relies on glucose too.',
      analogy: 'Insulin works like a key that opens the cell door.',
      lensCaption: 'A muscle cell taking in glucose', scene: 'muscle',
      path: [[234, 270], [252, 236], [266, 222], [230, 232], [180, 244], [140, 290], [126, 340]],
      lens: pad([bead(16, 40, 16), bead(24, 62, 16), bead(44, 50, 14), bead(58, 36, 14), bead(66, 60, 14),
        bead(80, 28, 10, '#d3a84b'), bead(86, 50, 10, '#d3a84b'), bead(78, 72, 10, '#d3a84b')]) }
  ],
  sources: [
    { label: 'OpenStax Anatomy & Physiology 2e: Chemical Digestion and Absorption', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/23-7-chemical-digestion-and-absorption-a-closer-look' },
    { label: 'NCBI Bookshelf: Physiology, Carbohydrates', url: 'https://www.ncbi.nlm.nih.gov/books/NBK459280/' }
  ],
  scope: 'A simplified picture of a typical healthy-adult pathway, for conversation. Sugars such as fructose and galactose are absorbed alongside glucose and are mostly handled by the liver.'
};
