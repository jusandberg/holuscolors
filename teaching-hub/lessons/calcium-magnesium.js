const CA = '#a9a28c', MG = '#5f9a8a';
const ca = (x, y, o = {}) => ({ x, y, w: 12, h: 12, r: '2px', bg: '#e6e2d6', border: `2px solid ${CA}`, o: 1, ...o });
const mg = (x, y, o = {}) => ({ x, y, w: 13, h: 13, r: '50%', bg: MG, border: '2px solid #fff', o: 1, ...o });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: MG, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const piece = (x, y, w, h, bg) => ({ x, y, w, h, r: '42% 58% 50% 46%', bg, border: 'none', o: 1 });

export default {
  id: 'calcium-magnesium',
  title: 'What happens to calcium and magnesium when you eat {food}',
  token: MG,
  foods: [
    { id: 'yogurt', name: 'Yogurt', food: 'yogurt', bite: 'a bowl of yogurt', note: 'Dairy is one of the most easily absorbed sources of calcium.', colors: ['#f6f1e4', '#e3dccb'] },
    { id: 'fort', name: 'Fortified plant drink', food: 'a fortified plant drink', bite: 'a glass of fortified soy drink', note: 'Fortified soy drink has about as much calcium as milk. Shake it well, since the calcium can settle.', colors: ['#e8dcc0', '#cbb88f'] },
    { id: 'almonds', name: 'Almonds', food: 'almonds', bite: 'a handful of almonds', note: 'Almonds bring both magnesium and some calcium.', colors: ['#b9875a', '#e6cfa8'] },
    { id: 'spinach', name: 'Spinach', food: 'spinach', bite: 'a plate of spinach', note: 'Spinach is rich in magnesium. It also has calcium, but most of it is locked up.', colors: ['#5f7a3a', '#8fa65a'] },
    { id: 'seeds', name: 'Pumpkin seeds', food: 'pumpkin seeds', bite: 'a handful of pumpkin seeds', note: 'Pumpkin seeds are one of the richest food sources of magnesium.', colors: ['#7a9a4a', '#c9c47a'] }
  ],
  stops: [
    { short: 'The meal', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'single',
      title: 'You eat {bite}. Let’s follow the minerals.',
      body: 'Calcium (white squares) and magnesium (green dots) are minerals that work as a team in your bones, muscles and nerves.',
      analogy: '{note}',
      lensCaption: 'Calcium and magnesium in the food', scene: 'none',
      path: [[250, 122]],
      lens: pad([piece(32, 36, 40, 30, 'food1'), piece(70, 62, 36, 28, 'food2'), ca(26, 32), ca(38, 40), mg(70, 58), mg(76, 68), ca(64, 30), mg(30, 72)]) },
    { short: 'Absorbed', place: 'Small intestine', organs: ['intestine'], label: [322, 420, 'start'], view: 'gut', form: 'single',
      title: 'Only part of it is absorbed.',
      body: 'Most calcium and magnesium are absorbed in the small intestine. You absorb about a third of the calcium you eat, and vitamin D helps you absorb more.',
      variants: { spinach: { title: 'Oxalates hold the calcium back.', body: 'Spinach has compounds called oxalates that bind to calcium, so very little of it is absorbed. The magnesium gets through more easily.' } },
      lensCaption: 'Minerals crossing the gut lining', scene: 'villi',
      path: [[250, 160], [262, 300], [250, 392], [284, 402], [272, 415], [240, 417], [219, 430], [232, 439], [254, 437]],
      lens: pad([ca(20, 26), ca(40, 22), mg(60, 26), ca(80, 22), mg(30, 44), ca(52, 46), mg(74, 44), mg(44, 64)]) },
    { short: 'Blood', place: 'Bloodstream', organs: ['heart'], label: [296, 226, 'start'], view: 'gut', form: 'single',
      title: 'Blood calcium is kept very steady.',
      body: 'Your heart, nerves and muscles need blood calcium in a narrow range. If you don’t eat enough, the body takes calcium from your bones to keep blood levels normal.',
      analogy: 'Like a bank account: bones are the savings, and the body withdraws when food doesn’t cover the bills.',
      lensCaption: 'Calcium travelling in the blood', scene: 'blood',
      path: [[254, 437], [240, 360], [240, 270], [262, 226]],
      lens: pad([ca(16, 46), ca(34, 56), mg(52, 46), ca(70, 56), mg(86, 46)]) },
    { short: 'Bones', place: 'Bones', organs: ['bones'], label: [146, 656, 'end'], form: 'single',
      title: 'Most of it is stored in bone.',
      body: 'About 99% of your calcium and about 60% of your magnesium are in your bones and teeth. Bone is rebuilt all the time, so it needs a steady supply.',
      lensCaption: 'Minerals laid down in bone', scene: 'none',
      path: [[262, 240], [250, 400], [214, 560], [208, 660]],
      lens: pad([{ x: 50, y: 56, w: 150, h: 46, r: '999px', bg: '#f4efe1', border: '5px solid #cfc4a6', o: 1 }, ca(26, 54), ca(40, 60), mg(54, 52), ca(68, 60), mg(82, 54)]) },
    { short: 'Muscles', place: 'Muscles + nerves', organs: ['tissues'], label: [146, 656, 'end'], form: 'single',
      title: 'Calcium squeezes, magnesium relaxes.',
      body: 'Calcium lets muscles contract and nerves send signals. Magnesium helps muscles relax afterwards and is needed for hundreds of reactions in the body, including making energy.',
      analogy: 'Like the gas and brake pedals of every muscle, including your heart.',
      lensCaption: 'Calcium and magnesium in a muscle fibre', scene: 'muscle',
      path: [[208, 660], [196, 656]],
      lens: pad([ca(24, 40), ca(40, 60), mg(60, 40), mg(76, 60)]) },
    { short: 'Kidneys', place: 'Kidneys', organs: ['kidneys'], label: [334, 346, 'start'], view: 'torso', form: 'single',
      title: 'The kidneys keep the balance.',
      body: 'Your kidneys hold on to calcium and magnesium when you’re low and let more go in urine when you have extra.',
      lensCaption: 'Kidneys filtering minerals', scene: 'blood',
      path: [[196, 640], [200, 460], [188, 352]],
      lens: pad([ca(20, 46), mg(40, 56), ca(60, 46, { o: .4 }), mg(80, 56, { o: .4 })]) }
  ],
  sources: [
    { label: 'NIH Office of Dietary Supplements: Calcium fact sheet', url: 'https://ods.od.nih.gov/factsheets/Calcium-HealthProfessional/' },
    { label: 'NIH Office of Dietary Supplements: Magnesium fact sheet', url: 'https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/' }
  ],
  scope: 'A simplified picture for conversation. Supplement needs depend on diet, age and health conditions.'
};
