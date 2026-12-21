const T = '#ad6459';
const dna = (x0, y, n = 8, dx = 10, s = 0) => Array.from({ length: n }, (_, k) => ({ x: x0 + k * dx, y: y + (k % 2 ? 6 : -6), w: 12, h: 12, r: '50%', bg: ['#7a6a9a', '#6f91a2', '#d3a84b', '#c86d56'][(k + s) % 4], border: '2px solid #fff', o: 1 }));
const mark = (x, y) => ({ x, y, w: 22, h: 22, r: '50%', bg: 'transparent', border: '3px solid #d9443a', o: 1 });
// a fat-and-cholesterol carrier with its apoE "address label"
const carrier = (x, y, w = 44, o = 1) => ({ x, y, w, h: w, r: '50%', bg: '#e6c98a', border: '3px solid #fff', o });
const tag = (x, y, o = 1) => ({ x, y, w: 16, h: 16, r: '50%', bg: '#ad6459', border: '2px solid #fff', o });
const dock = (x, y, o = 1) => ({ x, y, w: 20, h: 36, r: '9px 9px 3px 3px', bg: '#71836d', border: 'none', o });
const blob = (x, y, w, h, bg, o = 1) => ({ x, y, w, h, r: '46% 54% 50% 50%', bg, border: 'none', o });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);

export default {
  id: 'apoe4',
  title: 'APOE4: a gene that affects how you handle fat',
  token: T,
  stops: [
    { short: 'The gene', place: 'Every cell', organs: ['tissues'], label: [92, 300, 'end'], form: 'single',
      title: 'Everyone carries two copies of the APOE gene.',
      body: 'You get one copy from each parent. There are three common versions: ε2, ε3 (the most common) and ε4. About 1 in 4 people carry at least one ε4 copy.',
      analogy: 'Same recipe, three slightly different spellings.',
      lensCaption: 'Two copies of the gene, one with the ε4 spelling (circled)', scene: 'none',
      path: [[126, 340]],
      lens: pad([...dna(15, 35, 8, 10, 0), ...dna(15, 65, 8, 10, 2).slice(0, 3), mark(55, 59)]) },
    { short: 'After a meal', place: 'Small intestine', organs: ['intestine'], label: [322, 420, 'start'], view: 'gut', form: 'single',
      title: 'Fat and cholesterol travel in small carriers.',
      body: 'After a meal, fat and cholesterol are packed into tiny carriers that travel through the blood. Apolipoprotein E (apoE) sits on their surface.',
      analogy: 'ApoE works like an address label that tells the liver, “take me in.”',
      lensCaption: 'Fat carriers (gold) with apoE labels (red)', scene: 'villi',
      path: [[126, 340], [200, 330], [250, 392], [284, 402]],
      lens: pad([carrier(30, 40), tag(41, 30), carrier(62, 55, 51), tag(74, 44), carrier(40, 72, 39), tag(50, 64)]) },
    { short: 'Liver', place: 'Liver', organs: ['liver'], label: [174, 278, 'end'], view: 'gut', form: 'single',
      title: 'The liver uses apoE to clear these carriers.',
      body: 'Docking spots on liver cells grab the apoE label and pull the carriers out of the blood. With ε4, the liver tends to make fewer of the spots that clear LDL cholesterol.',
      lensCaption: 'Docking spots (green): fewer with ε4', scene: 'blood',
      path: [[284, 402], [262, 330], [228, 290]],
      lens: pad([dock(25, 80), dock(45, 80), dock(65, 80, .3), dock(85, 80, .3), carrier(28, 58, 39), tag(36, 48), carrier(58, 38, 39), tag(66, 28), carrier(80, 52, 39), tag(88, 42)]) },
    { short: 'Heart', place: 'Blood vessels', organs: ['heart'], label: [296, 226, 'start'], view: 'gut', form: 'single',
      title: 'More LDL cholesterol can stay in the blood.',
      body: 'On average, people with ε4 have somewhat higher LDL cholesterol, which over many years matters for heart health. Some studies find their LDL also rises more with saturated fat.',
      analogy: 'More delivery trucks left circling the block.',
      lensCaption: 'Extra LDL carriers left in the bloodstream', scene: 'blood',
      path: [[228, 290], [240, 250], [262, 226]],
      lens: pad([carrier(22, 30, 33), carrier(45, 24, 33), carrier(70, 32, 33), carrier(30, 52, 33), carrier(55, 50, 33), carrier(80, 56, 33), carrier(40, 74, 33), carrier(66, 76, 33)]) },
    { short: 'Brain', place: 'Brain', organs: ['brain'], label: [302, 68, 'start'], form: 'single',
      title: 'ApoE also moves fats around the brain.',
      body: 'The brain uses apoE to move cholesterol between cells. The ε4 version is linked to a higher chance of memory changes later in life, but many people with ε4 never have them.',
      analogy: 'A higher chance, not a certainty.',
      lensCaption: 'ApoE carrying fats between brain cells', scene: 'none',
      path: [[262, 226], [250, 150], [250, 66]],
      lens: pad([blob(50, 50, 170, 120, '#efc9bf'), carrier(30, 40, 30), tag(36, 33), carrier(62, 58, 30), tag(68, 51), carrier(46, 68, 30), tag(52, 61)]) },
    { short: 'Habits', place: 'Everyday eating', organs: ['heart', 'liver', 'tissues'], label: [92, 300, 'end'], form: 'single',
      title: 'Genes load the dice. Habits still matter.',
      body: 'A Mediterranean-style pattern helps everyone, and may help ε4 carriers even more: swap saturated fats for olive oil, nuts and fish, add fibre from oats and beans, stay active and don’t smoke.',
      analogy: 'You can’t change the spelling, but you can change what the recipe gets cooked with.',
      lensCaption: 'Olive oil, oats, beans, greens and fish', scene: 'none',
      path: [[250, 66], [250, 150], [200, 260], [126, 340]],
      lens: pad([{ x: 28, y: 32, w: 44, h: 56, r: '50% 50% 50% 50% / 60% 60% 40% 40%', bg: '#c7b07a', border: '3px solid #fff', o: 1 }, blob(62, 30, 60, 45, '#e8dcc0'), blob(38, 66, 39, 33, '#b4877b'), blob(52, 72, 33, 30, '#9a6a5c'), blob(72, 62, 66, 45, '#71836d'), blob(80, 36, 69, 33, '#8aa3b0')]) }
  ],
  sources: [
    { label: 'MedlinePlus Genetics: APOE gene', url: 'https://medlineplus.gov/genetics/gene/apoe/' },
    { label: 'National Institute on Aging: Alzheimer’s disease genetics fact sheet', url: 'https://www.nia.nih.gov/health/genetics-and-family-history/alzheimers-disease-genetics-fact-sheet' },
    { label: 'Masson LF et al. Genetic variation and the lipid response to dietary intervention: a systematic review. Am J Clin Nutr. 2003', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Masson+Genetic+variation+lipid+response+dietary+intervention+systematic+review' }
  ],
  scope: 'A simplified picture for conversation. ε4 raises the odds; it doesn’t decide anyone’s health. Genetic test results should be interpreted with a qualified professional.'
};
