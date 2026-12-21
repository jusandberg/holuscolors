const T = '#9a4a3a';
const fe = (x, y, w = 12, o = {}) => ({ x, y, w, h: w, r: '3px', bg: T, border: '2px solid #fff', o: 1, ...o });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const piece = (x, y, w, h, bg) => ({ x, y, w, h, r: '42% 58% 50% 46%', bg, border: 'none', o: 1 });
const rbc = (x, y) => ({ x, y, w: 26, h: 26, r: '50%', bg: '#d9786a', border: '5px solid #c8504a', o: 1 });
const ring = (x, y) => ({ x, y, w: 24, h: 24, r: '50%', bg: 'transparent', border: '4px solid #d3a84b', o: 1 });

export default {
  id: 'iron',
  title: 'What happens to iron when you eat {food}',
  token: T,
  foods: [
    { id: 'beef', name: 'Beef', food: 'beef', bite: 'a piece of beef', note: 'Beef has heme iron, the form found in meat, fish and poultry.', colors: ['#8a3a34', '#b0605a'] },
    { id: 'lentils', name: 'Lentils', food: 'lentils', bite: 'a bowl of lentils', note: 'Lentils have non-heme iron, the form found in plant foods.', colors: ['#c86d56', '#9a5d50'] },
    { id: 'pepper', name: 'Lentils + red pepper', food: 'lentils with red pepper', bite: 'lentils with red pepper', note: 'The same lentils, now with the vitamin C in red pepper.', colors: ['#c86d56', '#d9443a'] },
    { id: 'tea', name: 'Spinach + tea', food: 'spinach with tea', bite: 'a spinach salad with a cup of tea', note: 'Spinach has non-heme iron. The tea is drunk with the meal.', colors: ['#5f7a3a', '#b0703a'] }
  ],
  stops: [
    { short: 'The meal', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'single',
      title: 'You eat {bite}. Let’s follow the iron.',
      body: 'Iron is a mineral your body uses to carry oxygen in the blood. It comes in two forms: heme iron from animal foods, and non-heme iron from plants and fortified foods.',
      analogy: '{note}',
      lensCaption: 'Iron (red squares) held inside the food', scene: 'none',
      path: [[250, 122]],
      lens: pad([piece(30, 32, 34, 26, 'food1'), piece(70, 36, 30, 24, 'food2'), piece(48, 70, 36, 28, 'food1'), fe(30, 32), fe(70, 36), fe(48, 70), fe(36, 38, 9), fe(54, 64, 9)]) },
    { short: 'Stomach', place: 'Stomach', organs: ['stomach', 'esophagus'], label: [334, 318, 'start'], view: 'gut', form: 'single',
      title: 'Stomach acid frees the iron.',
      body: 'Stomach acid helps release iron from food and keeps non-heme iron in a form that’s easier to absorb.',
      analogy: 'This is why medications that lower stomach acid can reduce iron absorption over time.',
      lensCaption: 'Iron being released into the stomach', scene: 'swirl',
      path: [[250, 140], [250, 180], [251, 230], [257, 265], [272, 292], [290, 314]],
      lens: pad([piece(34, 40, 22, 18, 'food1'), piece(66, 62, 20, 16, 'food2'), fe(26, 24), fe(52, 30), fe(76, 36), fe(30, 64), fe(52, 52), fe(76, 74)]) },
    { short: 'Absorbed', place: 'Top of the small intestine', organs: ['intestine'], label: [322, 380, 'start'], view: 'gut', form: 'single',
      title: 'Only some of it gets through.',
      body: 'Iron is absorbed in the first part of the small intestine. The body controls iron here, at the way in, because it has no easy way to get rid of extra.',
      variants: {
        beef: { title: 'Heme iron gets through easily.', body: 'Heme iron has its own entry route into the gut lining, so it’s absorbed well and isn’t much affected by the rest of the meal.' },
        lentils: { title: 'Plant iron is harder to absorb.', body: 'Non-heme iron is absorbed less easily than heme iron. Compounds in legumes and whole grains called phytates hold on to some of it.' },
        pepper: { title: 'Vitamin C opens the door wider.', body: 'Vitamin C keeps non-heme iron in the form the gut lining can take in, so more of the iron from the lentils is absorbed.' },
        tea: { title: 'Tea holds some iron back.', body: 'Compounds in tea and coffee bind to non-heme iron, so less is absorbed. Having tea between meals instead of with them helps.' }
      },
      lensCaption: 'Iron crossing the gut lining', scene: 'villi',
      path: [[262, 346], [240, 350], [220, 364], [240, 361], [250, 392]],
      lens: pad([fe(20, 24), fe(42, 20), fe(64, 26), fe(84, 22), fe(30, 46), fe(56, 44), fe(78, 48), fe(44, 66)]) },
    { short: 'Blood', place: 'Bloodstream', organs: ['heart'], label: [296, 226, 'start'], view: 'gut', form: 'single',
      title: 'A carrier protein takes it through the blood.',
      body: 'Free iron can damage cells, so in the blood it’s always carried by a protein called transferrin.',
      analogy: 'Like a safe deposit box on wheels.',
      lensCaption: 'Transferrin (gold rings) carrying iron', scene: 'blood',
      path: [[250, 380], [238, 330], [240, 260], [262, 226]],
      lens: pad([ring(18, 46), fe(18, 46, 10), ring(42, 54), fe(42, 54, 10), ring(66, 46), fe(66, 46, 10), ring(88, 54), fe(88, 54, 10)]) },
    { short: 'Bone marrow', place: 'Bone marrow', organs: ['bones'], label: [146, 656, 'end'], form: 'single',
      title: 'Bone marrow builds red blood cells.',
      body: 'Most of your iron ends up in haemoglobin, the part of red blood cells that carries oxygen. Bone marrow makes about two million new red blood cells every second.',
      analogy: 'Low iron means fewer, smaller red blood cells, which can leave you tired and short of breath.',
      lensCaption: 'New red blood cells, each loaded with iron', scene: 'blood',
      path: [[262, 240], [250, 400], [214, 560], [208, 660]],
      lens: pad([rbc(20, 44), rbc(44, 56), rbc(68, 44), rbc(88, 58), fe(20, 44, 8), fe(44, 56, 8), fe(68, 44, 8), fe(88, 58, 8)]) },
    { short: 'Storage', place: 'Liver', organs: ['liver'], label: [174, 278, 'end'], view: 'gut', form: 'single',
      title: 'Extra iron is stored for later.',
      body: 'The liver keeps a store of iron in a protein called ferritin. When old red blood cells are broken down, their iron is recycled. A ferritin blood test shows how full the store is.',
      lensCaption: 'Iron packed into ferritin stores', scene: 'none',
      path: [[208, 640], [222, 460], [228, 300]],
      lens: pad([...[[34, 40], [46, 40], [40, 50], [28, 50], [52, 50], [34, 60], [46, 60]].map(([x, y]) => fe(x, y, 11)), { x: 40, y: 50, w: 54, h: 54, r: '50%', bg: 'transparent', border: '4px solid #d3a84b', o: 1 }, fe(76, 44), fe(72, 64)]) }
  ],
  sources: [
    { label: 'NIH Office of Dietary Supplements: Iron fact sheet for health professionals', url: 'https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/' },
    { label: 'OpenStax Anatomy & Physiology 2e: Erythrocytes', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/18-3-erythrocytes' }
  ],
  scope: 'A simplified picture for conversation. Iron needs differ by age, sex, pregnancy and menstruation.'
};
