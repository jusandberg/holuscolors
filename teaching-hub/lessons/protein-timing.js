const AA = ['#c86d56', '#6f91a2', '#d3a84b', '#71836d'];
const b = (x, y, k, w = 14, o = {}) => ({ x, y, w, h: w, r: '50%', bg: AA[k % 4], border: '2px solid #fff', o: 1, ...o });
const bar = (x, h, bg) => ({ x, y: 88 - h / 2, w: 22, h, r: '6px 6px 2px 2px', bg, border: 'none', o: 1 });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: AA[0], border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const row = (x, y, n, s, dx = 9) => Array.from({ length: n }, (_, k) => b(x + k * dx, y + (k % 2 ? 3 : -3), k + s));

export default {
  id: 'protein-timing',
  title: 'Protein needs and timing',
  token: '#c86d56',
  foods: [
    { id: 'typical', name: 'A typical day', food: '', bite: '', note: 'Many people eat little protein at breakfast and most of it at dinner.', colors: ['#c86d56', '#e98f6f'] },
    { id: 'spread', name: 'Spread out', food: '', bite: '', note: 'The same protein, spread more evenly across breakfast, lunch and dinner.', colors: ['#71836d', '#8fa48a'] }
  ],
  stops: [
    { short: 'How much', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'single',
      title: 'How much protein do you need?',
      body: 'Adults need at least 0.8 g of protein per kg of body weight each day. Many experts suggest older adults aim higher, around 1.0 to 1.2 g per kg, to help keep muscle.',
      analogy: '{note}',
      lensCaption: 'Amino acids, the building blocks of protein', scene: 'none',
      path: [[250, 122]],
      lens: pad([...row(20, 36, 5, 0), ...row(34, 64, 5, 2)]) },
    { short: 'Always rebuilding', place: 'Muscles', organs: ['tissues'], label: [146, 656, 'end'], form: 'single',
      title: 'Muscle is rebuilt every day.',
      body: 'Your body is always breaking down and rebuilding muscle. After each meal with enough protein, building gets ahead for a few hours. Between meals, breakdown catches up.',
      lensCaption: 'Old pieces out, new pieces in', scene: 'muscle',
      path: [[250, 160], [230, 400], [196, 656]],
      lens: pad([b(20, 40, 0), b(30, 60, 1, 14, { o: .4 }), b(50, 50, 2), b(66, 36, 3), b(80, 58, 0)]) },
    { short: 'Spread it out', place: 'Through the day', organs: ['stomach', 'intestine'], label: [334, 318, 'start'], view: 'gut', form: 'single',
      title: 'Spreading protein across meals helps.',
      body: 'Muscle building responds best to a decent amount of protein at a time, often around 25 to 30 g per meal for adults. The body can’t store extra for later.',
      variants: {
        typical: { title: 'A big dinner can’t make up for a small breakfast.', body: 'With 10 g at breakfast and 60 g at dinner, muscle gets one strong building signal a day. Much of the extra at dinner is used for energy instead.' },
        spread: { title: 'Three building signals instead of one.', body: 'With about 25 to 30 g at each meal, muscle gets a strong building signal three times a day, from the same total amount of protein.' }
      },
      lensCaption: 'Protein at breakfast, lunch and dinner', scene: 'none',
      path: [[196, 640], [240, 400], [290, 314]],
      lens: pad([bar(25, 40, '#c86d56'), bar(50, 40, '#c86d56'), bar(75, 40, '#c86d56')]) },
    { short: 'No storage', place: 'Liver + kidneys', organs: ['liver', 'kidneys'], label: [174, 278, 'end'], view: 'torso', form: 'single',
      title: 'Extra protein isn’t stored as protein.',
      body: 'When you eat more protein than you can use at once, the liver removes the nitrogen and the rest is burned for energy or stored as fat. The nitrogen leaves through the kidneys as urea.',
      lensCaption: 'Extra amino acids being broken down', scene: 'blood',
      path: [[290, 314], [228, 296], [190, 350]],
      lens: pad([b(18, 46, 0), b(34, 54, 1), b(50, 46, 2), b(66, 54, 3, 10, { o: .5 }), b(82, 46, 0, 10, { o: .5 })]) },
    { short: 'Exercise', place: 'Muscles', organs: ['tissues'], label: [146, 656, 'end'], form: 'single',
      title: 'Strength training turns up the signal.',
      body: 'Resistance exercise tells muscle to grow. Protein in the hours afterwards provides the building blocks. The two work best together.',
      analogy: 'Exercise is the order; protein is the delivery.',
      lensCaption: 'A muscle fibre building new protein', scene: 'muscle',
      path: [[190, 350], [196, 656]],
      lens: pad([...row(20, 50, 8, 0, 9)]) },
    { short: 'With age', place: 'Muscles', organs: ['tissues', 'bones'], label: [146, 656, 'end'], form: 'single',
      title: 'With age, muscle needs a louder signal.',
      body: 'As we get older, muscle responds less to the same amount of protein. Getting enough at each meal and staying active become even more important to stay strong.',
      lensCaption: 'Fewer pieces being built in', scene: 'muscle',
      path: [[196, 656], [196, 680], [196, 656]],
      lens: pad([...row(20, 50, 4, 0, 9), ...row(56, 50, 4, 0, 9).map(x => ({ ...x, o: .35 }))]) }
  ],
  sources: [
    { label: 'Bauer J et al. Evidence-based recommendations for optimal dietary protein intake in older people (PROT-AGE). J Am Med Dir Assoc. 2013', url: 'https://pubmed.ncbi.nlm.nih.gov/23867520/' },
    { label: 'Dietitians of Canada / Unlock Food: Protein', url: 'https://www.unlockfood.ca/en/Articles/Protein/Protein-Foods-for-Vegetarians.aspx' }
  ],
  scope: 'A simplified picture for conversation. Protein needs vary with age, activity and health conditions, including kidney disease.'
};
