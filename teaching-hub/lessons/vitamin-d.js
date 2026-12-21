const T = '#e0a83a';
const d = (x, y, w = 13, o = {}) => ({ x, y, w, h: w, r: '50%', bg: T, border: '2px solid #fff', o: 1, ...o });
const ca = (x, y) => ({ x, y, w: 11, h: 11, r: '2px', bg: '#e6e2d6', border: '2px solid #a9a28c', o: 1 });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const piece = (x, y, w, h, bg) => ({ x, y, w, h, r: '42% 58% 50% 46%', bg, border: 'none', o: 1 });

export default {
  id: 'vitamin-d',
  title: 'How your body gets and uses vitamin D',
  token: T,
  foods: [
    { id: 'salmon', name: 'Salmon', food: 'salmon', bite: 'salmon', note: 'Fatty fish like salmon is one of the few foods naturally rich in vitamin D.', colors: ['#e98f6f', '#f3b39b'] },
    { id: 'milk', name: 'Fortified milk', food: 'milk', bite: 'a glass of milk', note: 'In Canada, cow’s milk and most plant drinks are fortified with vitamin D.', colors: ['#f6f1e4', '#e3dccb'] },
    { id: 'egg', name: 'Egg yolk', food: 'eggs', bite: 'an egg', note: 'Egg yolks contain a small amount of vitamin D.', colors: ['#f0cf6b', '#f6f1e4'] },
    { id: 'supp', name: 'Supplement', food: 'a supplement', bite: 'a vitamin D supplement', note: 'Canada’s food guide recommends a daily 400 IU vitamin D supplement for adults over 50.', colors: ['#e0a83a', '#f0cf8a'] }
  ],
  stops: [
    { short: 'Sunlight', place: 'Skin', organs: ['skin'], label: [106, 284, 'end'], form: 'single',
      title: 'Your skin can make vitamin D.',
      body: 'When sunlight hits bare skin, it turns a form of cholesterol into vitamin D. In Canada, the sun is too weak to do this from about October to March.',
      analogy: 'Sunscreen, darker skin and age all reduce how much the skin makes.',
      lensCaption: 'Sunlight making vitamin D in the skin', scene: 'none',
      path: [[122, 282]],
      lens: pad([{ x: 50, y: 72, w: 140, h: 40, r: '8px', bg: '#f1d9c6', border: 'none', o: 1 }, { x: 24, y: 20, w: 8, h: 36, r: '999px', bg: '#f0c75a', border: 'none', o: 1 }, { x: 50, y: 16, w: 8, h: 36, r: '999px', bg: '#f0c75a', border: 'none', o: 1 }, { x: 76, y: 20, w: 8, h: 36, r: '999px', bg: '#f0c75a', border: 'none', o: 1 }, d(28, 66), d(52, 70), d(74, 64)]) },
    { short: 'Food', place: 'Mouth + small intestine', organs: ['mouth', 'intestine'], label: [322, 126, 'start'], form: 'single',
      title: 'Or it comes from {bite}.',
      body: 'Vitamin D from food is absorbed in the small intestine. It dissolves in fat, so it’s absorbed best with a meal that has some fat in it.',
      analogy: '{note}',
      lensCaption: 'Vitamin D in food, carried along with fat', scene: 'none',
      path: [[150, 220], [210, 150], [250, 122]],
      lens: pad([piece(30, 34, 34, 26, 'food1'), piece(70, 40, 30, 24, 'food2'), { x: 48, y: 72, w: 36, h: 36, r: '50%', bg: '#d3a84b', border: 'none', o: 1 }, d(30, 34), d(70, 40), d(48, 72)]) },
    { short: 'Liver', place: 'Liver', organs: ['liver'], label: [174, 278, 'end'], view: 'gut', form: 'single',
      title: 'The liver makes the storage form.',
      body: 'Whether it came from sunlight or food, vitamin D travels to the liver. The liver changes it into the form that circulates and is stored. This is what a vitamin D blood test measures.',
      lensCaption: 'Vitamin D being converted', scene: 'blood',
      path: [[250, 160], [250, 250], [228, 290]],
      lens: pad([d(16, 46), d(32, 54), d(48, 46), d(66, 54, 15, { bg: '#c98a2a' }), d(82, 46, 15, { bg: '#c98a2a' })]) },
    { short: 'Kidneys', place: 'Kidneys', organs: ['kidneys'], label: [334, 346, 'start'], view: 'torso', form: 'single',
      title: 'The kidneys switch it on.',
      body: 'When the body needs more calcium, the kidneys turn vitamin D into its active form. This active form works like a hormone.',
      analogy: 'Like the final step that turns a key in the ignition.',
      lensCaption: 'Vitamin D being activated', scene: 'blood',
      path: [[222, 300], [196, 340], [188, 352]],
      lens: pad([d(20, 50, 15, { bg: '#c98a2a' }), d(42, 50, 15, { bg: '#c98a2a' }), d(64, 50, 17, { bg: '#b0702a' }), d(84, 50, 17, { bg: '#b0702a' })]) },
    { short: 'Calcium', place: 'Small intestine', organs: ['intestine'], label: [322, 420, 'start'], view: 'gut', form: 'single',
      title: 'It helps you absorb calcium.',
      body: 'Active vitamin D tells the gut lining to absorb more calcium from food. Without enough vitamin D, you absorb only a small share of the calcium you eat.',
      lensCaption: 'Calcium (white) let in with vitamin D’s help', scene: 'villi',
      path: [[200, 370], [219, 430], [232, 439], [254, 437]],
      lens: pad([d(20, 24, 15, { bg: '#b0702a' }), d(70, 22, 15, { bg: '#b0702a' }), ca(32, 34), ca(48, 28), ca(60, 40), ca(80, 36), ca(40, 52), ca(66, 56)]) },
    { short: 'Bones', place: 'Bones', organs: ['bones'], label: [146, 656, 'end'], form: 'single',
      title: 'Calcium builds strong bones.',
      body: 'Calcium is built into your bones, and vitamin D helps keep them strong. Vitamin D also supports muscles and the immune system.',
      analogy: 'Low vitamin D over time can lead to weaker bones.',
      lensCaption: 'Calcium being laid down in bone', scene: 'none',
      path: [[252, 440], [230, 560], [208, 660]],
      lens: pad([{ x: 50, y: 56, w: 150, h: 46, r: '999px', bg: '#f4efe1', border: '5px solid #cfc4a6', o: 1 }, ca(26, 54), ca(40, 60), ca(54, 52), ca(68, 60), ca(82, 54), d(40, 24), d(64, 26)]) }
  ],
  sources: [
    { label: 'NIH Office of Dietary Supplements: Vitamin D fact sheet for health professionals', url: 'https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/' },
    { label: 'Health Canada: Vitamin D and calcium, updated dietary reference intakes', url: 'https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/vitamins-minerals/vitamin-calcium-updated-dietary-reference-intakes-nutrition.html' }
  ],
  scope: 'A simplified picture for conversation. Vitamin D needs vary with age, skin colour, sun exposure and health conditions.'
};
