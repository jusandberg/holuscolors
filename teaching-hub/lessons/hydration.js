const T = '#6f91a2', NA = '#d3a84b';
const drop = (x, y, w = 14, o = {}) => ({ x, y, w, h: w, r: '50% 50% 50% 0', bg: '#9fbccb', border: 'none', o: 1, ...o });
const salt = (x, y) => ({ x, y, w: 10, h: 10, r: '2px', bg: NA, border: 'none', o: 1 });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const drops = pts => pts.map(([x, y]) => drop(x, y));

export default {
  id: 'hydration',
  title: 'What happens when you drink {food}',
  token: T,
  foods: [
    { name: 'Water', food: 'a glass of water', bite: 'a glass of water', note: 'Plain water doesn’t need any digestion before it’s absorbed.', colors: ['#9fbccb', '#cfe0e8'] },
    { name: 'Tea or coffee', food: 'a cup of tea', bite: 'a cup of tea', note: 'Tea and coffee count toward your daily fluids too.', colors: ['#b0703a', '#d8a06a'] },
    { name: 'Milk', food: 'a glass of milk', bite: 'a glass of milk', note: 'Milk brings water with electrolytes, protein and natural sugar, which help the body hold on to it.', colors: ['#f6f1e4', '#e3dccb'] },
    { name: 'Broth', food: 'a bowl of broth', bite: 'a bowl of broth', note: 'Broth brings water along with sodium, which helps the body hold on to it.', colors: ['#d8a84a', '#c9a07a'] },
    { name: 'Watermelon', food: 'watermelon', bite: 'some watermelon', note: 'Watermelon is about 90% water, so food adds to your fluids too.', colors: ['#d96a6a', '#8fa65a'] }
  ],
  stops: [
    { short: 'First sip', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'single',
      title: 'You have {bite}. Let’s follow the water.',
      body: 'More than half of an adult’s body is water. We lose some all day through breath, sweat and urine, so we top it up with drinks and food.',
      analogy: '{note}',
      lensCaption: 'Water on its way in', scene: 'none',
      path: [[250, 122]],
      lens: pad(drops([[22, 30], [46, 22], [72, 30], [30, 54], [56, 50], [80, 58], [24, 78], [50, 78], [74, 82]])) },
    { short: 'Stomach', place: 'Stomach', organs: ['stomach', 'esophagus'], label: [334, 318, 'start'], view: 'gut', form: 'single',
      title: 'Water passes through quickly.',
      body: 'On an empty stomach, plain water moves on to the small intestine within minutes. With a meal, it travels along with the food.',
      lensCaption: 'Water moving through the stomach', scene: 'swirl',
      path: [[250, 140], [250, 180], [251, 230], [257, 265], [272, 292], [290, 314]],
      lens: pad(drops([[30, 30], [56, 24], [74, 40], [34, 58], [62, 62], [48, 44], [26, 76], [76, 74]])) },
    { short: 'Small intestine', place: 'Small intestine', organs: ['intestine'], label: [322, 420, 'start'], view: 'gut', form: 'single',
      title: 'Water follows salt into the body.',
      body: 'Most water is absorbed in the small intestine. It follows sodium and other electrolytes across the gut lining. That’s why oral rehydration drinks contain a little salt and sugar.',
      analogy: 'Electrolytes are like a tow rope that pulls water along.',
      lensCaption: 'Sodium (gold) leading water across the lining', scene: 'villi',
      path: [[250, 392], [284, 402], [272, 415], [240, 417], [219, 430], [232, 439], [254, 437], [282, 440], [280, 456], [240, 454], [222, 462], [232, 475], [262, 474]],
      lens: pad([salt(20, 30), drop(30, 22), drop(28, 38), salt(52, 34), drop(62, 26), drop(60, 42), salt(80, 30), drop(88, 22), drop(86, 40), salt(36, 56), drop(46, 50), drop(44, 64)]) },
    { short: 'Large intestine', place: 'Large intestine', organs: ['colon'], label: [330, 440, 'start'], view: 'gut', form: 'single',
      title: 'The large intestine takes back the rest.',
      body: 'Your gut adds its own fluids during digestion. The large intestine reclaims most of what’s left, which keeps stool soft but formed.',
      lensCaption: 'Water being drawn back out of the gut', scene: 'colon',
      path: [[222, 478], [195, 470], [195, 420], [198, 392], [214, 384], [250, 386]],
      lens: pad(drops([[24, 30], [44, 24], [66, 30], [34, 50], [58, 52], [80, 46]])) },
    { short: 'Everywhere', place: 'Blood + body', organs: ['heart', 'tissues'], label: [92, 300, 'end'], form: 'single',
      title: 'Water travels everywhere.',
      body: 'From the blood, water moves into and around every cell. It carries nutrients, cushions joints and helps you cool down through sweat.',
      lensCaption: 'Water moving into a muscle cell', scene: 'muscle',
      path: [[238, 340], [240, 280], [264, 226], [230, 232], [180, 244], [140, 290], [126, 340]],
      lens: pad(drops([[20, 40], [36, 58], [54, 36], [70, 60], [84, 34], [28, 76]])) },
    { short: 'Kidneys', place: 'Kidneys', organs: ['kidneys', 'bladder'], label: [334, 346, 'start'], view: 'torso', form: 'single',
      title: 'The kidneys keep the balance.',
      body: 'Your kidneys filter your blood all day. When you’re low on water, a hormone tells them to hold on to it and urine turns darker. When you’ve had plenty, they let more go.',
      analogy: 'Pale yellow urine usually means you’re well hydrated.',
      lensCaption: 'Kidneys deciding how much water to keep', scene: 'blood',
      path: [[140, 290], [176, 330], [190, 352], [210, 420], [240, 500], [250, 514]],
      lens: pad([...drops([[18, 44], [34, 56], [50, 44], [66, 56], [82, 44]]), salt(26, 66), salt(58, 32), salt(76, 68)]) }
  ],
  sources: [
    { label: 'OpenStax Anatomy & Physiology 2e: Water Balance', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/26-2-water-balance' },
    { label: 'Health Canada: Canada’s food guide, make water your drink of choice', url: 'https://food-guide.canada.ca/en/healthy-eating-recommendations/make-water-your-drink-of-choice/' }
  ],
  scope: 'A simplified picture for a typical healthy adult, for conversation. Fluid needs vary with body size, activity, climate and health conditions.'
};
