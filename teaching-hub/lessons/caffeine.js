const T = '#9a5d50', A = '#71836d';
const bead = (x, y, w = 14, bg = T, o = {}) => ({ x, y, w, h: w, r: '50%', bg, border: '2px solid #fff', o: 1, ...o });
const slot = (x, y) => ({ x, y, w: 30, h: 16, r: '999px 999px 4px 4px', bg: '#f2cdbd', border: '2px solid #e3a68c', o: 1 });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const scatter = pts => pts.map(([x, y]) => bead(x, y));

export default {
  id: 'caffeine',
  title: 'What happens when you drink {food}',
  token: T,
  foods: [
    { name: 'Coffee', food: 'a cup of coffee', bite: 'a cup of coffee', note: 'A 250 mL cup of brewed coffee has roughly 100 to 180 mg of caffeine.', colors: ['#6b4a3a', '#9a7258'] },
    { name: 'Espresso', food: 'an espresso', bite: 'an espresso', note: 'A single shot of espresso has roughly 60 to 80 mg of caffeine.', colors: ['#4a3228', '#c9a07a'] },
    { name: 'Black tea', food: 'a cup of black tea', bite: 'a cup of black tea', note: 'A cup of black tea has roughly 30 to 70 mg of caffeine.', colors: ['#b0703a', '#d8a06a'] },
    { name: 'Green tea', food: 'a cup of green tea', bite: 'a cup of green tea', note: 'A cup of green tea has roughly 25 to 45 mg of caffeine.', colors: ['#9aa64e', '#c9c47a'] },
    { name: 'Energy drink', food: 'an energy drink', bite: 'an energy drink', note: 'A 250 mL energy drink has about 80 mg of caffeine, and larger cans have more.', colors: ['#6f91a2', '#d3a84b'] }
  ],
  stops: [
    { short: 'First sip', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'single',
      title: 'You drink {bite}. Let’s follow the caffeine.',
      body: 'Caffeine is a small molecule that mixes easily into both water and fat, so it moves through the body quickly and reaches almost every part of it.',
      analogy: '{note}',
      lensCaption: 'Caffeine molecules in your drink', scene: 'none',
      path: [[250, 122]],
      lens: pad(scatter([[22, 30], [46, 22], [72, 30], [30, 54], [56, 50], [80, 58], [24, 78], [50, 78], [74, 82]])) },
    { short: 'Absorbed', place: 'Stomach + small intestine', organs: ['stomach', 'intestine', 'esophagus'], label: [334, 318, 'start'], view: 'gut', form: 'single',
      title: 'It’s absorbed fast.',
      body: 'Almost all of the caffeine passes through the stomach and small intestine into the blood within about 45 minutes. Levels usually peak 30 to 60 minutes after you drink it.',
      lensCaption: 'Caffeine crossing the gut lining', scene: 'villi',
      path: [[250, 140], [250, 180], [251, 230], [257, 265], [272, 292], [290, 314], [250, 392], [284, 402], [272, 415]],
      lens: pad(scatter([[18, 22], [40, 18], [62, 24], [84, 20], [28, 42], [52, 44], [74, 42], [22, 64], [46, 62], [70, 66]])) },
    { short: 'Brain', place: 'Brain', organs: ['brain'], label: [302, 68, 'start'], form: 'single',
      title: 'Caffeine blocks the sleepy signal.',
      body: 'During the day, a compound called adenosine builds up in the brain and makes you feel tired. Caffeine sits in the spots adenosine would use, so the tired signal can’t get through.',
      analogy: 'Like a car parked in someone else’s spot.',
      lensCaption: 'Caffeine (brown) filling the spots adenosine (green) would use', scene: 'none',
      path: [[262, 380], [240, 330], [238, 250], [250, 200], [250, 150], [250, 66]],
      lens: pad([slot(22, 74), slot(50, 74), slot(78, 74), bead(22, 64, 16), bead(50, 64, 16), bead(78, 64, 16),
        bead(30, 26, 14, A), bead(56, 32, 14, A), bead(80, 22, 14, A), bead(40, 44, 14, A)]) },
    { short: 'Heart + body', place: 'Heart + muscles', organs: ['heart', 'tissues'], label: [92, 300, 'end'], form: 'single',
      title: 'You may feel it in your body too.',
      body: 'Caffeine can nudge your heart rate up and make you feel more energetic. At higher amounts, some people feel jittery, anxious or get an upset stomach.',
      lensCaption: 'Caffeine reaching a muscle cell', scene: 'muscle',
      path: [[250, 120], [252, 190], [266, 222], [230, 232], [180, 244], [140, 290], [126, 340]],
      lens: pad(scatter([[24, 40], [40, 60], [58, 36], [72, 58], [84, 32]])) },
    { short: 'Liver', place: 'Liver', organs: ['liver'], label: [174, 278, 'end'], view: 'gut', form: 'single',
      title: 'The liver clears it slowly.',
      body: 'The liver breaks caffeine down. On average it takes about 5 hours for half of it to leave your body, and this varies a lot. Pregnancy, some medications and your genes can make it last much longer.',
      analogy: 'Half-life: after 5 hours, half your coffee is still on board.',
      lensCaption: 'Caffeine being broken down in the blood', scene: 'blood',
      path: [[140, 290], [180, 260], [212, 276], [228, 290]],
      lens: pad([bead(16, 46), bead(32, 54), bead(48, 46), bead(64, 54, 15, '#c9a07a'), bead(76, 44, 15, '#c9a07a'), bead(88, 54, 15, '#c9a07a')]) },
    { short: 'Kidneys', place: 'Kidneys', organs: ['kidneys', 'bladder'], label: [334, 346, 'start'], view: 'torso', form: 'single',
      title: 'What’s left leaves through the kidneys.',
      body: 'The broken-down pieces are filtered out by the kidneys and leave in urine. A coffee at 3 p.m. can still be partly in your system at bedtime.',
      lensCaption: 'Leftover pieces being filtered out', scene: 'blood',
      path: [[222, 310], [196, 340], [190, 352], [210, 420], [240, 500], [250, 514]],
      lens: pad([bead(20, 50, 15, '#c9a07a'), bead(44, 50, 15, '#c9a07a'), bead(68, 50, 15, '#c9a07a')]) }
  ],
  sources: [
    { label: 'Health Canada: Caffeine in food', url: 'https://www.canada.ca/en/health-canada/services/food-nutrition/food-safety/food-additives/caffeine-foods.html' },
    { label: 'NCBI Bookshelf: Caffeine for the Sustainment of Mental Task Performance, Pharmacology of Caffeine', url: 'https://www.ncbi.nlm.nih.gov/books/NBK223808/' }
  ],
  scope: 'A simplified picture for conversation. Health Canada suggests most healthy adults keep caffeine to 400 mg a day or less, with lower amounts during pregnancy and breastfeeding.'
};
