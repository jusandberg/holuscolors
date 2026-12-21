// GLP-1: the body's own fullness hormone, and how GLP-1 medications use the same signal.
// The two "views" work like the food buttons: each stop can change its text for the medication view.
const T = '#5f9a8a';
const g = (x, y, w = 14, o = {}) => ({ x, y, w, h: w, r: '50%', bg: T, border: '2px solid #fff', o: 1, ...o });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const piece = (x, y, w, h, bg) => ({ x, y, w, h, r: '42% 58% 50% 46%', bg, border: 'none', o: 1 });
const ins = (x, y) => ({ x, y, w: 22, h: 9, r: '999px', bg: '#d3a84b', border: 'none', o: 1 });
const gluc = (x, y, o = 1) => ({ x, y, w: 13, h: 13, r: '50%', bg: '#6f91a2', border: '2px solid #fff', o });
const GUT = [[262, 374], [284, 390], [270, 404], [236, 404], [214, 414], [228, 428], [252, 428], [286, 440], [282, 456], [240, 456]];

export default {
  id: 'glp-1',
  title: 'GLP-1: how your body says “I’ve had enough”',
  token: T,
  pickLabel: 'Pick a view',
  foods: [
    { id: 'own', name: 'Your own GLP-1', food: 'a meal', bite: 'a meal', note: 'GLP-1 is a hormone your gut makes every time you eat.', colors: ['#8fa65a', '#c86d56'] },
    { id: 'med', name: 'On a GLP-1 medication', food: 'a meal', bite: 'a meal', note: 'GLP-1 medications are made to act like your own GLP-1. They are prescribed and monitored by a doctor.', colors: ['#8fa65a', '#c86d56'] }
  ],
  stops: [
    { short: 'The meal', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'single',
      title: 'You eat a meal. Let’s follow GLP-1.',
      body: 'GLP-1 is one of the messages your gut sends after you eat. It helps manage blood sugar and tells your body when it’s had enough.',
      analogy: '{note}',
      lensCaption: 'A mixed meal of carbohydrate, protein and fat', scene: 'none',
      path: [[250, 122]],
      lens: pad([piece(28, 34, 34, 26, 'food1'), piece(70, 40, 30, 24, 'food2'), piece(48, 72, 36, 28, 'food1')]) },
    { short: 'Gut lining', place: 'Small intestine', organs: ['intestine', 'stomach'], label: [322, 450, 'start'], view: 'gut', form: 'single',
      title: 'Cells in the gut lining release GLP-1.',
      body: 'Special cells in the lining of the small intestine, called L-cells, sense sugar, fat and protein from the meal. Within about 10 minutes they release GLP-1 into the blood.',
      variants: { med: { title: 'The medication is already on board.', body: 'Your gut still makes its own GLP-1 after the meal. The medication adds a long-lasting version of the same signal, which is there all day, not only after eating.' } },
      lensCaption: 'L-cells (dark) sending out GLP-1 (teal)', scene: 'villi',
      path: [[250, 140], [251, 230], [290, 314], ...GUT],
      lens: pad([{ x: 30, y: 30, w: 26, h: 26, r: '40%', bg: '#4f7f73', border: 'none', o: 1 }, { x: 70, y: 30, w: 26, h: 26, r: '40%', bg: '#4f7f73', border: 'none', o: 1 }, g(30, 54), g(42, 64), g(70, 56), g(60, 70), g(82, 70)]) },
    { short: 'Pancreas', place: 'Pancreas', organs: ['pancreas'], label: [322, 364, 'start'], view: 'gut', form: 'single',
      title: 'It helps the pancreas handle blood sugar.',
      body: 'GLP-1 tells the pancreas to release more insulin, but only when blood sugar is rising. It also lowers glucagon, the hormone that raises blood sugar.',
      analogy: 'Because it works only when sugar is up, it’s like a helper that steps in when needed.',
      variants: { med: { analogy: 'This blood-sugar effect is one reason these medications were first developed.' } },
      lensCaption: 'GLP-1 (teal) prompting insulin (gold) as glucose (blue) rises', scene: 'blood',
      path: [[240, 454], [256, 392], [270, 370], [282, 356]],
      lens: pad([gluc(16, 44), gluc(32, 56), gluc(48, 44), g(64, 56), g(80, 44), ins(28, 70), ins(60, 32)]) },
    { short: 'Stomach', place: 'Stomach', organs: ['stomach'], label: [334, 318, 'start'], view: 'gut', form: 'single',
      title: 'It slows the stomach down.',
      body: 'GLP-1 slows how fast the stomach empties. Food stays longer, so you feel full sooner and sugar enters the blood more gradually.',
      variants: { med: { title: 'The stomach slows down a lot more.', body: 'With the medication, the stomach empties much more slowly. Many people feel full after small amounts. Nausea, bloating or constipation are common, especially early on or after a dose change.' } },
      lensCaption: 'Food leaving the stomach slowly', scene: 'swirl',
      path: [[282, 356], [292, 330], [290, 314]],
      lens: pad([piece(40, 46, 40, 30, 'food1'), piece(64, 62, 30, 24, 'food2'), g(24, 30), g(76, 30)]) },
    { short: 'Brain', place: 'Brain', organs: ['brain', 'vagus'], label: [302, 68, 'start'], form: 'single',
      title: 'It tells the brain you’ve had enough.',
      body: 'GLP-1 signals reach the brain’s appetite centre. Hunger eases and fullness builds, which helps you stop eating at a comfortable point.',
      variants: { med: { title: 'Appetite becomes much quieter.', body: 'The longer-lasting signal keeps appetite lower through the day. Many people find small portions are all they want.' } },
      lensCaption: 'Fullness signals (teal) reaching the brain', scene: 'none',
      path: [[290, 314], [244, 260], [242, 140], [250, 66]],
      lens: pad([{ x: 50, y: 50, w: 120, h: 90, r: '50%', bg: '#efdde0', border: 'none', o: 1 }, g(36, 44), g(54, 36), g(62, 58), g(44, 62)]) },
    { short: 'Short-lived', place: 'Bloodstream', organs: ['heart'], label: [296, 226, 'start'], view: 'gut', form: 'single',
      title: 'Your own GLP-1 lasts only minutes.',
      body: 'An enzyme in the blood called DPP-4 breaks GLP-1 down within a few minutes. So the natural signal is short and tied to each meal.',
      variants: { med: { title: 'The medication is built to last.', body: 'GLP-1 medications are designed to resist that enzyme, so the signal lasts much longer. Some are taken once a week.' } },
      lensCaption: 'GLP-1 being broken down by DPP-4 (grey)', scene: 'blood',
      path: [[250, 66], [252, 160], [262, 226]],
      lens: pad([g(20, 46), g(36, 54, 14, { o: .6 }), g(52, 46, 14, { o: .3 }), { x: 70, y: 50, w: 20, h: 20, r: '30%', bg: '#a9b0b4', border: 'none', o: 1 }]) },
    { short: 'Eating well', place: 'Muscles', organs: ['tissues'], label: [92, 300, 'end'], form: 'single',
      title: 'Eating well when appetite is low.',
      body: 'When you’re eating less, every bite counts. Protein at each meal and regular strength training help protect muscle. Nutrient-dense foods help prevent shortfalls in vitamins and minerals.',
      variants: { med: { body: 'On a GLP-1 medication, muscle and bone can be lost along with fat. Protein at each meal, strength training and nutrient-dense foods help protect them. Smaller meals, eating slowly and sipping fluids through the day can ease side effects.' } },
      analogy: 'Any questions about the medication itself belong with the prescribing doctor or pharmacist.',
      lensCaption: 'A muscle cell taking in amino acids', scene: 'muscle',
      path: [[262, 226], [180, 244], [140, 290], [126, 340]],
      lens: pad([{ x: 16, y: 40, w: 14, h: 14, r: '50%', bg: '#c86d56', border: '2px solid #fff', o: 1 }, { x: 30, y: 58, w: 14, h: 14, r: '50%', bg: '#6f91a2', border: '2px solid #fff', o: 1 }, { x: 50, y: 46, w: 14, h: 14, r: '50%', bg: '#d3a84b', border: '2px solid #fff', o: 1 }, { x: 66, y: 58, w: 14, h: 14, r: '50%', bg: '#71836d', border: '2px solid #fff', o: 1 }])
    }
  ],
  sources: [
    { label: 'Frontiers in Endocrinology (2021): GLP-1 secretion from intestinal L-cells', url: 'https://www.frontiersin.org/journals/endocrinology/articles/10.3389/fendo.2021.694284/full' },
    { label: 'Joint advisory (2025): Nutritional priorities to support GLP-1 therapy', url: 'https://obesity.org/nutritional-priorities-to-support-glp-1-therapy-for-obesity' }
  ],
  scope: 'A simplified picture for conversation, not medical advice. Some medications also act on a second gut hormone (GIP). Dosing and side-effect questions belong with the prescribing doctor or pharmacist.'
};
