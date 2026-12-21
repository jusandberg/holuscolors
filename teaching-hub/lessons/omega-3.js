const T = '#4f8aa8';
const b = (x, y, w = 14, bg = T, o = {}) => ({ x, y, w, h: w, r: '50%', bg, border: '2px solid #fff', o: 1, ...o });
const zig = (x, y, w = 40, bg = T) => ({ x, y, w, h: 9, r: '999px', bg, border: 'none', o: 1 });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const piece = (x, y, w, h, bg) => ({ x, y, w, h, r: '42% 58% 50% 46%', bg, border: 'none', o: 1 });
const GUT = [[262, 374], [284, 390], [270, 404], [236, 404], [214, 414], [228, 428], [252, 428]];

export default {
  id: 'omega-3',
  title: 'What happens to omega-3s when you eat {food}',
  token: T,
  foods: [
    { id: 'salmon', name: 'Salmon', food: 'salmon', bite: 'salmon', note: 'Fatty fish has EPA and DHA, the omega-3s your body uses directly.', colors: ['#e98f6f', '#f3b39b'] },
    { id: 'sardines', name: 'Sardines', food: 'sardines', bite: 'sardines', note: 'Sardines are a rich, low-mercury source of EPA and DHA.', colors: ['#9aa3a8', '#c9ced1'] },
    { id: 'walnuts', name: 'Walnuts', food: 'walnuts', bite: 'a handful of walnuts', note: 'Walnuts have ALA, the plant form of omega-3.', colors: ['#b9875a', '#e6cfa8'] },
    { id: 'flax', name: 'Ground flax or chia', food: 'ground flax', bite: 'a spoonful of ground flax', note: 'Flax and chia are among the richest plant sources of ALA. Flax needs to be ground to be absorbed well.', colors: ['#a8763e', '#5a4a3a'] }
  ],
  stops: [
    { short: 'The meal', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'drop',
      title: 'You eat {bite}. Let’s follow the omega-3s.',
      body: 'Omega-3s are a family of fats your body can’t make from scratch, so they have to come from food.',
      analogy: '{note}',
      lensCaption: 'Omega-3 fats (blue) inside the food', scene: 'none',
      path: [[250, 122]],
      lens: pad([piece(32, 36, 40, 30, 'food1'), piece(70, 62, 36, 28, 'food2'), zig(32, 36, 26), zig(70, 62, 22), zig(30, 74, 30), zig(70, 28, 28)]) },
    { short: 'Absorbed', place: 'Small intestine', organs: ['intestine', 'lymph'], label: [322, 420, 'start'], view: 'gut', form: 'bundle',
      title: 'Absorbed like other fats.',
      body: 'Omega-3s are digested and absorbed the same way as other fats: broken down with bile and enzymes, then packed into travel bundles that enter the lymph.',
      analogy: 'Eating them with a meal that has some fat helps absorption.',
      lensCaption: 'Omega-3s packed into travel bundles', scene: 'villi',
      path: [[250, 160], [262, 300], ...GUT],
      lens: pad([b(26, 30, 30, '#d3a84b', { border: '4px solid #6f91a2' }), b(56, 26, 30, '#d3a84b', { border: '4px solid #6f91a2' }), b(82, 34, 30, '#d3a84b', { border: '4px solid #6f91a2' }), zig(26, 30, 14), zig(56, 26, 14), zig(82, 34, 14)]) },
    { short: 'Liver', place: 'Liver', organs: ['liver'], label: [174, 278, 'end'], view: 'gut', form: 'single',
      title: 'The liver can convert some.',
      body: 'Your body can turn ALA from plants into EPA and DHA, but only a small amount gets converted, often less than 10%.',
      variants: {
        salmon: { title: 'Already in the ready-to-use form.', body: 'Fish provides EPA and DHA directly, so no conversion is needed. The liver sends them out to the body.' },
        sardines: { title: 'Already in the ready-to-use form.', body: 'Fish provides EPA and DHA directly, so no conversion is needed. The liver sends them out to the body.' },
        walnuts: { title: 'Only a little ALA is converted.', body: 'The liver turns a small share of ALA into EPA, and even less into DHA. The rest is used for energy. This is why people who don’t eat fish sometimes consider an algae-based supplement.' },
        flax: { title: 'Only a little ALA is converted.', body: 'The liver turns a small share of ALA into EPA, and even less into DHA. The rest is used for energy. This is why people who don’t eat fish sometimes consider an algae-based supplement.' }
      },
      lensCaption: 'Omega-3s being sorted in the liver', scene: 'blood',
      path: [[254, 437], [238, 380], [237, 330], [228, 296]],
      lens: pad([b(18, 46), b(34, 54), b(50, 46), b(66, 54, 14, '#2f6f8f'), b(82, 46, 14, '#2f6f8f')]) },
    { short: 'Cell walls', place: 'Cells everywhere', organs: ['tissues'], label: [92, 300, 'end'], form: 'single',
      title: 'Built into every cell wall.',
      body: 'Omega-3s become part of the outer wall of cells throughout the body, keeping it flexible. They’re also turned into compounds that help calm inflammation.',
      analogy: 'Like swapping stiff bricks for flexible ones.',
      lensCaption: 'Omega-3s (blue) tucked into a cell wall', scene: 'none',
      path: [[228, 290], [180, 244], [140, 290], [126, 340]],
      lens: pad([...[14, 26, 38, 50, 62, 74, 86].map((x, k) => b(x, 50, 14, k % 2 ? T : '#e3d9c4')), zig(50, 30, 80, '#e3d9c4'), zig(50, 70, 80, '#e3d9c4')]) },
    { short: 'Brain + eyes', place: 'Brain', organs: ['brain'], label: [302, 68, 'start'], form: 'single',
      title: 'DHA is a building block for the brain.',
      body: 'DHA is one of the main fats in the brain and in the retina at the back of the eye. It’s especially important during pregnancy and early childhood.',
      lensCaption: 'DHA in brain cells', scene: 'none',
      path: [[126, 340], [180, 230], [240, 150], [250, 66]],
      lens: pad([{ x: 50, y: 50, w: 120, h: 90, r: '50%', bg: '#efdde0', border: 'none', o: 1 }, b(34, 42, 14, '#2f6f8f'), b(52, 34, 14, '#2f6f8f'), b(66, 50, 14, '#2f6f8f'), b(44, 62, 14, '#2f6f8f'), b(62, 66, 14, '#2f6f8f')]) },
    { short: 'Heart', place: 'Heart', organs: ['heart'], label: [296, 226, 'start'], view: 'gut', form: 'single',
      title: 'They support the heart.',
      body: 'EPA and DHA help lower triglycerides, a type of fat in the blood, and support a steady heart rhythm. Eating fatty fish about twice a week is a common recommendation.',
      lensCaption: 'Fewer triglycerides (gold) in the blood', scene: 'blood',
      path: [[250, 80], [252, 160], [262, 226]],
      lens: pad([b(18, 46), b(40, 56), b(62, 46), b(84, 56), b(30, 64, 12, '#d3a84b'), b(74, 36, 12, '#d3a84b', { o: .4 })]) }
  ],
  sources: [
    { label: 'NIH Office of Dietary Supplements: Omega-3 fatty acids fact sheet', url: 'https://ods.od.nih.gov/factsheets/Omega3FattyAcids-HealthProfessional/' },
    { label: 'Heart & Stroke Foundation of Canada: Fats', url: 'https://www.heartandstroke.ca/healthy-living/healthy-eating/fats-and-oils' }
  ],
  scope: 'A simplified picture for conversation. Supplement decisions should consider medications and individual health.'
};
