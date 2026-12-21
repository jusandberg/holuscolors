const T = '#7a6a9a';
const dna = (x0, y, n = 8, dx = 10, s = 0) => Array.from({ length: n }, (_, k) => ({ x: x0 + k * dx, y: y + (k % 2 ? 6 : -6), w: 12, h: 12, r: '50%', bg: ['#7a6a9a', '#6f91a2', '#d3a84b', '#c86d56'][(k + s) % 4], border: '2px solid #fff', o: 1 }));
const mark = (x, y) => ({ x, y, w: 20, h: 20, r: '50%', bg: 'transparent', border: '3px solid #d9443a', o: 1 });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);

export default {
  id: 'nutrigenomics',
  title: 'Your genes and food',
  token: T,
  stops: [
    { short: 'Your DNA', place: 'Every cell', organs: ['tissues'], label: [92, 300, 'end'], form: 'single',
      title: 'Every cell carries your genetic recipe book.',
      body: 'Your DNA has instructions for making enzymes and other proteins. Small spelling differences between people, called variants, can change how your body handles certain foods and nutrients.',
      analogy: 'Nutrigenomics studies how genes and food affect each other.',
      lensCaption: 'A stretch of DNA with one small difference (circled)', scene: 'none',
      path: [[126, 340]],
      lens: pad([...dna(15, 50, 8), mark(55, 44)]) },
    { short: 'Bitter taste', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'single',
      title: 'Genes shape how food tastes.',
      body: 'Variants in a bitter taste gene called TAS2R38 make some people much more sensitive to bitter flavours in vegetables like broccoli, Brussels sprouts and kale.',
      analogy: 'Roasting, a little salt or pairing with other flavours can soften bitterness for “super-tasters.”',
      lensCaption: 'Bitter taste receptors on the tongue', scene: 'none',
      path: [[126, 340], [200, 200], [250, 122]],
      lens: pad([...dna(15, 30, 8, 10, 1), { x: 30, y: 70, w: 28, h: 20, r: '50% 50% 4px 4px', bg: '#e7a9a0', border: 'none', o: 1 }, { x: 70, y: 70, w: 28, h: 20, r: '50% 50% 4px 4px', bg: '#e7a9a0', border: 'none', o: 1 }]) },
    { short: 'Caffeine', place: 'Liver', organs: ['liver'], label: [174, 278, 'end'], view: 'gut', form: 'single',
      title: 'Fast or slow caffeine clearers.',
      body: 'The liver enzyme that clears caffeine is made from a gene called CYP1A2. Depending on your variant, you may clear caffeine quickly or slowly, which affects how long a coffee keeps you up.',
      lensCaption: 'The liver enzyme at work', scene: 'blood',
      path: [[250, 160], [240, 260], [228, 290]],
      lens: pad([...dna(15, 30, 8, 10, 2), { x: 30, y: 70, w: 14, h: 14, r: '50%', bg: '#9a5d50', border: '2px solid #fff', o: 1 }, { x: 50, y: 70, w: 14, h: 14, r: '50%', bg: '#9a5d50', border: '2px solid #fff', o: 1 }, { x: 70, y: 70, w: 14, h: 14, r: '50%', bg: '#9a5d50', border: '2px solid #fff', o: .4 }]) },
    { short: 'Lactose', place: 'Small intestine', organs: ['intestine'], label: [322, 420, 'start'], view: 'gut', form: 'single',
      title: 'Whether milk sugar stays easy to digest.',
      body: 'Most people make less lactase after childhood. A variant near the lactase gene, common in people of Northern European descent, keeps it switched on into adulthood.',
      lensCaption: 'Lactase breaking down milk sugar', scene: 'villi',
      path: [[228, 290], [250, 392], [284, 402], [272, 415], [240, 417]],
      lens: pad([...dna(15, 24, 8, 10, 3), { x: 36, y: 50, w: 22, h: 12, r: '999px', bg: '#f0e6cc', border: '2px solid #cbb88f', o: 1 }, { x: 64, y: 50, w: 22, h: 12, r: '999px', bg: '#f0e6cc', border: '2px solid #cbb88f', o: 1 }]) },
    { short: 'Folate', place: 'Blood', organs: ['heart'], label: [296, 226, 'start'], view: 'gut', form: 'single',
      title: 'How efficiently you use folate.',
      body: 'Common variants in a gene called MTHFR make the body a little less efficient at using folate. For most people, eating plenty of folate-rich foods like leafy greens, beans and fortified grains is enough.',
      lensCaption: 'Folate (green) being put to work', scene: 'blood',
      path: [[240, 417], [240, 300], [262, 226]],
      lens: pad([...dna(15, 30, 8, 10, 0), { x: 30, y: 66, w: 14, h: 14, r: '50%', bg: '#71836d', border: '2px solid #fff', o: 1 }, { x: 50, y: 70, w: 14, h: 14, r: '50%', bg: '#71836d', border: '2px solid #fff', o: 1 }, { x: 70, y: 66, w: 14, h: 14, r: '50%', bg: '#71836d', border: '2px solid #fff', o: 1 }]) },
    { short: 'Not destiny', place: 'Brain', organs: ['brain'], label: [302, 68, 'start'], form: 'single',
      title: 'Genes load the dice. Habits still matter.',
      body: 'Food, sleep, activity and stress can switch genes on and off, a field called epigenetics. Genetic tests for nutrition are still developing, and most advice works well regardless of your genes.',
      analogy: 'Your genes are the recipe book; your habits decide which recipes get cooked.',
      lensCaption: 'Some genes switched on, others off', scene: 'none',
      path: [[262, 226], [250, 150], [250, 66]],
      lens: pad(dna(15, 50, 8).map((x, k) => ({ ...x, o: k % 3 === 0 ? .3 : 1 }))) }
  ],
  sources: [
    { label: 'MedlinePlus Genetics: Lactose intolerance', url: 'https://medlineplus.gov/genetics/condition/lactose-intolerance/' },
    { label: 'MedlinePlus Genetics: MTHFR gene', url: 'https://medlineplus.gov/genetics/gene/mthfr/' },
    { label: 'Cornelis MC et al. Coffee, CYP1A2 genotype, and risk of myocardial infarction. JAMA. 2006', url: 'https://pubmed.ncbi.nlm.nih.gov/16522833/' }
  ],
  scope: 'A simplified picture for conversation. Direct-to-consumer genetic tests vary in quality; results should be interpreted with a qualified professional.'
};
