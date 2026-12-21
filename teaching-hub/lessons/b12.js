const T = '#c8506a';
const b = (x, y, w = 12, o = {}) => ({ x, y, w, h: w, r: '50%', bg: T, border: '2px solid #fff', o: 1, ...o });
const IF = (x, y) => ({ x, y, w: 22, h: 14, r: '999px 999px 6px 6px', bg: '#d3a84b', border: 'none', o: 1 });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const piece = (x, y, w, h, bg) => ({ x, y, w, h, r: '42% 58% 50% 46%', bg, border: 'none', o: 1 });

export default {
  id: 'b12',
  title: 'What happens to vitamin B12 when you have {food}',
  token: T,
  foods: [
    { id: 'eggs', name: 'Eggs', food: 'eggs', bite: 'eggs', note: 'B12 is found naturally in animal foods like eggs, dairy, meat and fish.', colors: ['#f0cf6b', '#f6f1e4'] },
    { id: 'salmon', name: 'Salmon', food: 'salmon', bite: 'salmon', note: 'Fish like salmon and trout are good sources of B12.', colors: ['#e98f6f', '#f3b39b'] },
    { id: 'yogurt', name: 'Yogurt', food: 'yogurt', bite: 'yogurt', note: 'Dairy foods like milk and yogurt provide B12.', colors: ['#f6f1e4', '#e3dccb'] },
    { id: 'fort', name: 'Fortified plant drink', food: 'a fortified plant drink', bite: 'a fortified plant drink', note: 'Plants don’t make B12, so fortified foods and supplements are key for people who don’t eat animal foods.', colors: ['#e8dcc0', '#cbb88f'] },
    { id: 'supp', name: 'Supplement', food: 'a B12 supplement', bite: 'a B12 supplement', note: 'Supplements contain B12 on its own, not attached to food protein.', colors: ['#c8506a', '#e6a0b0'] }
  ],
  stops: [
    { short: 'The meal', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'single',
      title: 'You have {bite}. Let’s follow the B12.',
      body: 'Your body needs only a tiny amount of B12, but it needs help at almost every step to absorb it. In food, B12 is attached to protein.',
      analogy: '{note}',
      lensCaption: 'B12 (pink) attached to food protein', scene: 'none',
      path: [[250, 122]],
      lens: pad([piece(30, 34, 34, 26, 'food1'), piece(70, 40, 30, 24, 'food2'), piece(46, 72, 36, 28, 'food1'), b(30, 34), b(70, 40), b(46, 72)]) },
    { short: 'Stomach', place: 'Stomach', organs: ['stomach', 'esophagus'], label: [334, 318, 'start'], view: 'gut', form: 'single',
      title: 'Acid frees the B12, and a helper is made.',
      body: 'Stomach acid and enzymes release B12 from food protein. The stomach also makes a helper protein called intrinsic factor, which B12 will need later.',
      analogy: 'This is why older adults and people on acid-lowering medication or metformin can run low on B12.',
      variants: {
        fort: { title: 'Already free, but the helper is still made.', body: 'B12 in fortified foods isn’t attached to protein, so it doesn’t need stomach acid to be released. The stomach still makes intrinsic factor, which B12 will need later.', analogy: 'This is why fortified foods and supplements are recommended for adults over 50.' },
        supp: { title: 'Already free, but the helper is still made.', body: 'B12 in supplements isn’t attached to protein, so it doesn’t need stomach acid to be released. The stomach still makes intrinsic factor, which B12 will need later.', analogy: 'This is why fortified foods and supplements are recommended for adults over 50.' }
      },
      lensCaption: 'B12 released; intrinsic factor (gold) made', scene: 'swirl',
      path: [[250, 140], [250, 180], [251, 230], [257, 265], [272, 292], [290, 314]],
      lens: pad([b(26, 30), b(56, 26), b(78, 44), IF(30, 62), IF(62, 70), piece(46, 46, 20, 16, 'food1')]) },
    { short: 'Pairing up', place: 'Small intestine', organs: ['pancreas', 'intestine'], label: [322, 364, 'start'], view: 'gut', form: 'single',
      title: 'B12 pairs up with its helper.',
      body: 'In the small intestine, enzymes from the pancreas free B12 from a carrier it picked up in the stomach. It then joins up with intrinsic factor.',
      analogy: 'Like a key finding its keyring.',
      lensCaption: 'Each B12 docking with intrinsic factor', scene: 'none',
      path: [[262, 346], [240, 350], [220, 364], [240, 361]],
      lens: pad([IF(24, 40), b(24, 30), IF(52, 60), b(52, 50), IF(78, 40), b(78, 30)]) },
    { short: 'Absorbed', place: 'End of small intestine', organs: ['intestine'], label: [322, 470, 'start'], view: 'gut', form: 'single',
      title: 'Absorbed at the very end.',
      body: 'The pair travels all the way to the last part of the small intestine, called the ileum. Only there can the gut lining recognise intrinsic factor and let B12 in.',
      analogy: 'Gut surgery or conditions like Crohn’s that affect this spot can block B12 absorption.',
      lensCaption: 'B12 + helper entering the gut lining', scene: 'villi',
      path: [[250, 392], [284, 402], [272, 415], [240, 417], [219, 430], [232, 439], [254, 437], [282, 440], [280, 456], [240, 454], [222, 462], [232, 475], [262, 474]],
      lens: pad([IF(24, 36), b(24, 26), IF(52, 30), b(52, 20), IF(78, 40), b(78, 30)]) },
    { short: 'Storage', place: 'Liver', organs: ['liver'], label: [174, 278, 'end'], view: 'gut', form: 'single',
      title: 'The liver keeps years of supply.',
      body: 'Once in the blood, B12 is carried to the liver, which stores a large reserve. That’s why a low intake can take years to show up as a deficiency.',
      lensCaption: 'B12 being stored', scene: 'blood',
      path: [[262, 474], [240, 420], [234, 340], [228, 296]],
      lens: pad([...[[34, 40], [46, 40], [40, 50], [28, 50], [52, 50], [34, 60], [46, 60]].map(([x, y]) => b(x, y, 11)), b(76, 46), b(70, 64)]) },
    { short: 'Nerves + blood', place: 'Brain + bone marrow', organs: ['brain', 'bones'], label: [302, 68, 'start'], form: 'single',
      title: 'B12 keeps nerves and blood healthy.',
      body: 'B12 helps protect nerves and helps bone marrow make healthy red blood cells. Low B12 can cause tiredness, tingling in the hands and feet, and memory problems.',
      lensCaption: 'B12 supporting a nerve and new red blood cells', scene: 'none',
      path: [[228, 290], [240, 220], [250, 160], [250, 66]],
      lens: pad([{ x: 50, y: 34, w: 80, h: 10, r: '999px', bg: '#e3b9b0', border: 'none', o: 1 }, b(22, 34), b(50, 34), b(78, 34), { x: 32, y: 70, w: 24, h: 24, r: '50%', bg: '#d9786a', border: '5px solid #c8504a', o: 1 }, { x: 64, y: 72, w: 24, h: 24, r: '50%', bg: '#d9786a', border: '5px solid #c8504a', o: 1 }]) }
  ],
  sources: [
    { label: 'NIH Office of Dietary Supplements: Vitamin B12 fact sheet for health professionals', url: 'https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/' },
    { label: 'Dietitians of Canada / Unlock Food: Vitamin B12', url: 'https://www.unlockfood.ca/en/Articles/Vitamins-and-Minerals/What-you-need-to-know-about-Vitamin-B12.aspx' }
  ],
  scope: 'A simplified picture for conversation. A small amount of B12 can be absorbed without intrinsic factor when intakes are very high, which is how high-dose supplements help some people.'
};
