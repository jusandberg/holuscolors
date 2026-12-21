const T = '#71836d';
const strand = (x, y, w = 60, bg = '#71836d', o = {}) => ({ x, y, w, h: 11, r: '999px', bg, border: 'none', o: 1, ...o });
const bug = (x, y, bg) => ({ x, y, w: 18, h: 11, r: '999px', bg, border: '2px solid #fff', o: 1 });
const dot = (x, y) => ({ x, y, w: 9, h: 9, r: '50%', bg: '#d3a84b', border: 'none', o: 1 });
const gel = (x, y, w = 70) => ({ x, y, w, h: w * .8, r: '46% 54% 50% 50%', bg: 'rgba(143,164,138,.35)', border: '3px solid #8fa48a', o: 1 });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const piece = (x, y, w, h, bg) => ({ x, y, w, h, r: '42% 58% 50% 46%', bg, border: 'none', o: 1 });

export default {
  id: 'fibre-microbiome',
  title: 'What happens to fibre when you eat {food}',
  token: T,
  foods: [
    { id: 'oats', name: 'Oats', food: 'oats', bite: 'a bowl of oats', note: 'Oats are rich in soluble fibre, the kind that turns into a gel.', colors: ['#d8c39a', '#b89f6e'] },
    { id: 'beans', name: 'Beans', food: 'beans', bite: 'a bowl of beans', note: 'Beans and lentils have both soluble and insoluble fibre.', colors: ['#9a5d50', '#c86d56'] },
    { id: 'apple', name: 'Apple', food: 'an apple', bite: 'an apple', note: 'Apples have soluble fibre in the flesh and insoluble fibre in the skin.', colors: ['#c86d56', '#8fa65a'] },
    { id: 'bread', name: 'Whole-wheat bread', food: 'whole-wheat bread', bite: 'whole-wheat bread', note: 'Whole wheat is rich in insoluble fibre, the kind that adds bulk.', colors: ['#a8763e', '#e6cfa8'] }
  ],
  stops: [
    { short: 'The meal', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'strand',
      title: 'You eat {bite}. Let’s follow the fibre.',
      body: 'Fibre is the part of plant foods your own enzymes can’t break down. There are two main kinds: soluble fibre, which mixes with water, and insoluble fibre, which doesn’t.',
      analogy: '{note}',
      lensCaption: 'Fibre strands (green) inside the food', scene: 'none',
      path: [[250, 122]],
      lens: pad([piece(30, 34, 36, 28, 'food1'), piece(70, 40, 32, 26, 'food2'), piece(46, 74, 38, 28, 'food1'), strand(30, 34, 40), strand(70, 40, 34, '#8fa48a'), strand(46, 74, 42)]) },
    { short: 'Stomach', place: 'Stomach', organs: ['stomach', 'esophagus'], label: [334, 318, 'start'], view: 'gut', form: 'strand',
      title: 'Soluble fibre turns into a gel.',
      body: 'Soluble fibre soaks up water and becomes thick and gel-like. This slows how fast the stomach empties, so you feel full longer.',
      variants: { bread: { title: 'Insoluble fibre stays as it is.', body: 'Insoluble fibre doesn’t dissolve. It passes through the stomach mostly unchanged, adding bulk to the meal.' } },
      lensCaption: 'Fibre soaking up water', scene: 'swirl',
      path: [[250, 140], [250, 180], [251, 230], [257, 265], [272, 292], [290, 314]],
      lens: pad([gel(40, 44, 80), strand(40, 44, 40), gel(72, 70, 50), strand(72, 70, 26, '#8fa48a'), strand(24, 76, 40)]) },
    { short: 'Small intestine', place: 'Small intestine', organs: ['intestine', 'liver'], label: [322, 420, 'start'], view: 'gut', form: 'strand',
      title: 'Fibre slows things down on the way.',
      body: 'Fibre isn’t absorbed, so it passes through the small intestine. The gel slows how fast sugar reaches the blood. It also traps some bile, so the liver uses cholesterol to make more, which can help lower LDL cholesterol.',
      variants: { bread: { body: 'Fibre isn’t absorbed, so it passes through the small intestine. Insoluble fibre keeps food moving along and adds bulk.' } },
      lensCaption: 'Gel trapping bile (gold) as it passes', scene: 'villi',
      path: [[250, 392], [284, 402], [272, 415], [240, 417], [219, 430], [232, 439], [254, 437], [282, 440], [280, 456], [240, 454], [222, 462], [232, 475], [262, 474]],
      lens: pad([gel(40, 34, 70), strand(40, 34, 36), dot(30, 28), dot(48, 40), dot(36, 44), gel(76, 44, 44), dot(76, 44)]) },
    { short: 'Gut bacteria', place: 'Large intestine', organs: ['colon'], label: [330, 440, 'start'], view: 'gut', form: 'strand',
      title: 'Gut bacteria feast on it.',
      body: 'Trillions of bacteria live in the large intestine. They break down fibre that we can’t, a process called fermentation. Some gas is a normal side effect.',
      analogy: 'Fibre is food for your gut bacteria. More variety of plants feeds more variety of bacteria.',
      lensCaption: 'Bacteria feeding on fibre', scene: 'colon',
      path: [[222, 478], [195, 470], [195, 420], [198, 392], [214, 384], [250, 386]],
      lens: pad([strand(30, 30, 66), strand(64, 54, 70, '#8fa48a'), strand(36, 76, 60), bug(18, 44, '#6f91a2'), bug(52, 36, '#c86d56'), bug(80, 34, '#6f91a2'), bug(28, 62, '#c86d56'), bug(52, 68, '#6f91a2'), bug(82, 72, '#c86d56'), bug(62, 88, '#6f91a2')]) },
    { short: 'Helpful compounds', place: 'Gut lining', organs: ['colon'], label: [330, 470, 'start'], view: 'gut', form: 'single',
      title: 'Bacteria make compounds that help you.',
      body: 'As bacteria ferment fibre, they make short-chain fatty acids. One of them, butyrate, is the main fuel for the cells lining your colon and helps keep the gut lining strong.',
      lensCaption: 'Short-chain fatty acids (gold) feeding the gut lining', scene: 'villi',
      path: [[250, 386], [286, 382], [304, 396], [306, 440]],
      lens: pad([bug(22, 24, '#6f91a2'), bug(50, 20, '#c86d56'), bug(78, 26, '#6f91a2'), dot(28, 40), dot(44, 46), dot(60, 40), dot(76, 48), dot(36, 60), dot(56, 62), dot(70, 64)]) },
    { short: 'Regular', place: 'End of the gut', organs: ['colon'], label: [322, 482, 'start'], view: 'gut', form: 'strand',
      title: 'Fibre keeps things moving.',
      body: 'Insoluble fibre and water add bulk and soften stool, so it moves through more easily. Most Canadians get about half the fibre they need. Adding it slowly, with water, helps your gut adjust.',
      analogy: 'Adults need about 25 g a day for women and 38 g for men.',
      lensCaption: 'Soft, bulky stool moving along', scene: 'colon',
      path: [[306, 440], [304, 470], [290, 486], [272, 492]],
      lens: pad([{ x: 50, y: 50, w: 120, h: 70, r: '999px', bg: '#c9a07a', border: 'none', o: 1 }, strand(40, 44, 40), strand(60, 58, 36, '#8fa48a'), strand(48, 52, 30)]) }
  ],
  sources: [
    { label: 'Unlock Food (Dietitians of Canada): Fibre', url: 'https://www.unlockfood.ca/en/Articles/Fibre/Food-Sources-of-Fibre.aspx' },
    { label: 'Harvard T.H. Chan School of Public Health: Fiber', url: 'https://nutritionsource.hsph.harvard.edu/carbohydrates/fiber/' }
  ],
  scope: 'A simplified picture for conversation. Fibre needs and tolerance vary; people with some gut conditions may need individual advice.'
};
