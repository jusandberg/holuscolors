const T = '#7a6a9a';
const bd = (x, y, bg, w = 14, o = {}) => ({ x, y, w, h: w, r: '50%', bg, border: '2px solid #fff', o: 1, ...o });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const GH = '#c86d56', LE = '#71836d', CO = '#e0a83a', GL = '#6f91a2';
const many = (pts, bg, w) => pts.map(([x, y]) => bd(x, y, bg, w));

export default {
  id: 'sleep-stress-appetite',
  title: 'How sleep and stress change your appetite',
  token: T,
  stops: [
    { short: 'Short night', place: 'Brain', organs: ['brain'], label: [302, 68, 'start'], form: 'single',
      title: 'After a short night, the brain wants more.',
      body: 'When you’re short on sleep, the brain’s reward areas respond more strongly to high-energy foods, and the areas that help you pause and choose are less active.',
      analogy: 'Like shopping hungry: everything looks more tempting.',
      lensCaption: 'Reward signals (purple) turned up', scene: 'none',
      path: [[250, 66]],
      lens: pad([{ x: 50, y: 50, w: 120, h: 90, r: '50%', bg: '#efdde0', border: 'none', o: 1 }, ...many([[34, 40], [50, 34], [66, 42], [42, 58], [60, 60], [50, 48]], T, 16)]) },
    { short: 'Hunger', place: 'Stomach', organs: ['stomach'], label: [334, 318, 'start'], view: 'gut', form: 'single',
      title: 'The hunger signal gets louder.',
      body: 'Your stomach makes a hormone called ghrelin that tells the brain “I’m hungry.” Studies show ghrelin tends to rise after short sleep.',
      lensCaption: 'More ghrelin (coral) heading to the brain', scene: 'swirl',
      path: [[250, 120], [251, 230], [272, 292], [290, 314]],
      lens: pad(many([[24, 30], [44, 24], [66, 30], [82, 46], [30, 52], [52, 50], [72, 64], [40, 72], [60, 80]], GH, 15)) },
    { short: 'Fullness', place: 'Body fat', organs: ['bellyfat'], label: [354, 470, 'start'], view: 'torso', form: 'single',
      title: 'The fullness signal gets quieter.',
      body: 'Body fat makes a hormone called leptin that tells the brain “I’ve had enough.” Short sleep can lower leptin, so meals may feel less satisfying.',
      lensCaption: 'Less leptin (green) being sent out', scene: 'none',
      path: [[300, 330], [326, 440], [334, 470]],
      lens: pad([{ x: 50, y: 56, w: 130, h: 80, r: '46% 54% 50% 50%', bg: '#f6e8c4', border: 'none', o: 1 }, ...many([[36, 50], [60, 58]], LE, 15)]) },
    { short: 'Stress', place: 'Adrenal glands', organs: ['adrenals'], label: [326, 316, 'start'], view: 'torso', form: 'single',
      title: 'Stress releases cortisol.',
      body: 'Under stress, the adrenal glands on top of your kidneys release cortisol. It’s the body’s alarm hormone, built to give you quick energy to deal with a threat.',
      analogy: 'Useful for a short sprint, harder on the body when it’s switched on for weeks.',
      lensCaption: 'Cortisol (gold) released into the blood', scene: 'blood',
      path: [[330, 460], [316, 360], [314, 322]],
      lens: pad(many([[18, 46], [34, 56], [50, 46], [66, 56], [82, 46], [26, 64], [58, 36]], CO, 15)) },
    { short: 'Blood sugar', place: 'Liver', organs: ['liver'], label: [174, 278, 'end'], view: 'gut', form: 'single',
      title: 'Cortisol raises blood sugar.',
      body: 'Cortisol tells the liver to release glucose into the blood for quick energy. When stress keeps going, blood sugar can stay higher, and the body tends to store more fat around the middle.',
      lensCaption: 'Glucose (blue) released from the liver', scene: 'blood',
      path: [[300, 322], [260, 300], [228, 290]],
      lens: pad([...many([[20, 44], [44, 54], [68, 44]], CO, 13), ...many([[30, 60], [54, 36], [78, 60], [88, 40], [14, 58]], GL, 15)]) },
    { short: 'Cravings', place: 'Brain', organs: ['brain'], label: [302, 68, 'start'], form: 'single',
      title: 'Put together, cravings make sense.',
      body: 'More hunger, less fullness and a stressed brain all make sweet, salty and high-fat foods more appealing. This is biology, not a lack of willpower.',
      analogy: 'Regular sleep, regular meals and ways to unwind help bring these signals back into balance.',
      lensCaption: 'Hunger up, fullness down, stress on', scene: 'none',
      path: [[228, 290], [250, 200], [250, 66]],
      lens: pad([...many([[22, 30], [38, 24], [30, 44]], GH, 15), bd(76, 30, LE, 15), ...many([[60, 70], [76, 66], [68, 82]], CO, 15), ...many([[30, 72], [44, 66]], T, 15)]) }
  ],
  sources: [
    { label: 'NCBI Bookshelf: Physiology, Cortisol', url: 'https://www.ncbi.nlm.nih.gov/books/NBK538239/' },
    { label: 'Spiegel K et al. Sleep curtailment in healthy young men is associated with decreased leptin levels, elevated ghrelin levels, and increased hunger and appetite. Ann Intern Med. 2004', url: 'https://pubmed.ncbi.nlm.nih.gov/15583226/' }
  ],
  scope: 'A simplified picture for conversation. Research on sleep and appetite hormones shows average effects; individual responses vary.'
};
