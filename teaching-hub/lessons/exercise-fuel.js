const T = '#c86d56';
const atp = (x, y, o = {}) => ({ x, y, w: 20, h: 12, r: '4px', bg: '#d3a84b', border: '2px solid #fff', o: 1, ...o });
const gl = (x, y, o = {}) => ({ x, y, w: 13, h: 13, r: '50%', bg: '#6f91a2', border: '2px solid #fff', o: 1, ...o });
const fa = (x, y) => ({ x, y, w: 30, h: 8, r: '999px', bg: '#e0b84a', border: 'none', o: 1 });
const o2 = (x, y) => ({ x, y, w: 11, h: 11, r: '50%', bg: '#9fbccb', border: '2px solid #fff', o: 1 });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const cluster = (cx, cy) => [[0, 0], [10, 0], [5, 8], [-5, 8], [15, 8], [0, 16], [10, 16]].map(([dx, dy]) => gl(cx + dx, cy + dy));

export default {
  id: 'exercise-fuel',
  title: 'What fuels a workout',
  token: T,
  stops: [
    { short: 'First seconds', place: 'Muscles', organs: ['tissues'], label: [146, 656, 'end'], form: 'single',
      title: 'The first few seconds run on ready cash.',
      body: 'Muscles keep a tiny supply of ATP, the energy molecule cells use, plus a quick backup called creatine phosphate. Together they last only about 10 seconds of all-out effort.',
      analogy: 'Like the cash in your pocket: instant, but it runs out fast.',
      lensCaption: 'ATP (gold) being spent', scene: 'muscle',
      path: [[196, 656]],
      lens: pad([atp(24, 36), atp(44, 52), atp(64, 36, { o: .4 }), atp(80, 56, { o: .4 })]) },
    { short: 'Glycogen', place: 'Muscles', organs: ['tissues'], label: [146, 656, 'end'], form: 'single',
      title: 'Next, muscles break into their glycogen.',
      body: 'Muscles store glucose as glycogen. They can break it down fast, even without much oxygen, which powers hard efforts like sprints and heavy lifts.',
      analogy: 'This quick route also makes the burning feeling in hard efforts.',
      lensCaption: 'Glycogen (blue) being broken down', scene: 'muscle',
      path: [[196, 656], [190, 620], [196, 656]],
      lens: pad([...cluster(30, 34), atp(70, 40), atp(80, 60), atp(60, 64)]) },
    { short: 'Breathe', place: 'Lungs + heart', organs: ['lungs', 'heart'], label: [326, 250, 'start'], view: 'gut', form: 'single',
      title: 'Breathing and heart rate rise.',
      body: 'As exercise goes on, you breathe harder and your heart pumps faster to bring oxygen to the muscles. With oxygen, muscles get much more energy from each bit of fuel.',
      lensCaption: 'Oxygen (light blue) heading to muscles', scene: 'blood',
      path: [[196, 640], [230, 400], [214, 260], [262, 226]],
      lens: pad([o2(16, 44), o2(30, 56), o2(44, 44), o2(58, 56), o2(72, 44), o2(86, 56)]) },
    { short: 'Liver', place: 'Liver', organs: ['liver'], label: [174, 278, 'end'], view: 'gut', form: 'single',
      title: 'The liver tops up blood sugar.',
      body: 'The liver releases glucose from its own glycogen store so blood sugar stays steady and the brain keeps its fuel.',
      lensCaption: 'Glucose released into the blood', scene: 'blood',
      path: [[262, 226], [228, 290]],
      lens: pad([...cluster(26, 34).slice(0, 5), gl(60, 46), gl(74, 56), gl(88, 46)]) },
    { short: 'Fat', place: 'Fat stores', organs: ['bellyfat'], label: [354, 470, 'start'], view: 'torso', form: 'single',
      title: 'In longer, easier efforts, fat joins in.',
      body: 'During steady exercise like a long walk or easy ride, muscles use a bigger share of fat from fat stores. The harder the effort, the more muscles lean on carbohydrate.',
      analogy: 'Fat is a huge but slow-burning fuel tank.',
      lensCaption: 'Fatty acids (gold) released for fuel', scene: 'none',
      path: [[228, 290], [300, 400], [334, 470]],
      lens: pad([{ x: 30, y: 50, w: 70, h: 56, r: '46% 54% 50% 50%', bg: '#f6e8c4', border: 'none', o: 1 }, fa(60, 36), fa(70, 52), fa(82, 66)]) },
    { short: 'Refuel', place: 'Muscles', organs: ['tissues', 'stomach'], label: [146, 656, 'end'], form: 'single',
      title: 'Afterwards, refuel and repair.',
      body: 'After exercise, carbohydrate refills muscle and liver glycogen, and protein supplies building blocks to repair muscle. A meal or snack with both within a few hours works well for most people.',
      analogy: 'For example: yogurt with fruit, or a chicken and rice bowl.',
      lensCaption: 'Glycogen being restocked', scene: 'muscle',
      path: [[334, 470], [260, 560], [196, 656]],
      lens: pad([...cluster(36, 36), { x: 72, y: 60, w: 14, h: 14, r: '50%', bg: '#c86d56', border: '2px solid #fff', o: 1 }, { x: 84, y: 66, w: 14, h: 14, r: '50%', bg: '#71836d', border: '2px solid #fff', o: 1 }])
    }
  ],
  sources: [
    { label: 'OpenStax Anatomy & Physiology 2e: Muscle fiber contraction and relaxation (ATP sources)', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/10-3-muscle-fiber-contraction-and-relaxation' },
    { label: 'Dietitians of Canada, Academy of Nutrition and Dietetics, ACSM: Nutrition and Athletic Performance position stand (2016)', url: 'https://pubmed.ncbi.nlm.nih.gov/26891166/' }
  ],
  scope: 'A simplified picture for conversation. In real exercise all energy systems work at once; the mix shifts with intensity and duration.'
};
