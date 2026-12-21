const T = '#a8763e';
const bead = (x, y, w = 14, bg = T, o = {}) => ({ x, y, w, h: w, r: '50%', bg, border: '2px solid #fff', o: 1, ...o });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const scatter = (pts, w) => pts.map(([x, y]) => bead(x, y, w));
const piece = (x, y, w, h, bg) => ({ x, y, w, h, r: '42% 58% 50% 46%', bg, border: 'none', o: 1 });
const water = (x, y) => ({ x, y, w: 12, h: 12, r: '50% 50% 50% 0', bg: '#9fbccb', border: 'none', o: 1 });

export default {
  id: 'alcohol',
  title: 'What happens when you drink {food}',
  token: T,
  foods: [
    { name: 'Wine', food: 'a glass of wine', bite: 'a glass of wine', note: 'A 142 mL (5 oz) glass of 12% wine is one standard drink in Canada.', colors: ['#8a3a4a', '#b0606a'] },
    { name: 'Beer', food: 'a beer', bite: 'a beer', note: 'A 341 mL (12 oz) bottle of 5% beer is one standard drink.', colors: ['#d8a84a', '#f0d08a'] },
    { name: 'Cider', food: 'a cider', bite: 'a cider', note: 'A 341 mL (12 oz) bottle of 5% cider is one standard drink.', colors: ['#e0b85a', '#c9c47a'] },
    { name: 'Spirits', food: 'a shot of spirits', bite: 'a shot of spirits', note: 'A 43 mL (1.5 oz) shot of 40% spirits is one standard drink.', colors: ['#c9a07a', '#e6cfa8'] }
  ],
  stops: [
    { short: 'First sip', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'single',
      title: 'You drink {bite}. Let’s follow the alcohol.',
      body: 'Alcohol doesn’t need to be digested. It’s a small molecule that passes straight through the walls of the gut into the blood.',
      analogy: '{note}',
      lensCaption: 'Alcohol molecules in your drink', scene: 'none',
      path: [[250, 122]],
      lens: pad(scatter([[22, 30], [46, 22], [72, 30], [30, 54], [56, 50], [80, 58], [24, 78], [50, 78], [74, 82]])) },
    { short: 'Stomach', place: 'Stomach', organs: ['stomach', 'esophagus'], label: [334, 318, 'start'], view: 'gut', form: 'single',
      title: 'Some is absorbed in the stomach.',
      body: 'About a fifth of the alcohol is absorbed through the stomach wall. Food in the stomach holds the alcohol there longer, which slows how fast it reaches the blood.',
      analogy: 'This is why a drink on an empty stomach hits faster.',
      lensCaption: 'Alcohol mixing with food in the stomach', scene: 'swirl',
      path: [[250, 140], [250, 180], [251, 230], [257, 265], [272, 292], [290, 314]],
      lens: pad([...scatter([[30, 30], [56, 24], [74, 40], [34, 58], [62, 62]]), piece(46, 44, 26, 20, '#e6cfa8'), piece(26, 76, 22, 18, '#c9a07a'), piece(76, 74, 24, 18, '#e6cfa8')]) },
    { short: 'Small intestine', place: 'Small intestine', organs: ['intestine'], label: [322, 420, 'start'], view: 'gut', form: 'single',
      title: 'Most of it enters the blood here.',
      body: 'The rest is absorbed quickly in the small intestine. From the blood it spreads into the water throughout your body, including the brain.',
      lensCaption: 'Alcohol crossing the gut lining', scene: 'villi',
      path: [[250, 392], [284, 402], [272, 415], [240, 417], [219, 430], [232, 439], [254, 437]],
      lens: pad(scatter([[18, 22], [40, 18], [62, 24], [84, 20], [28, 42], [52, 44], [74, 42], [22, 64], [46, 62], [70, 66]])) },
    { short: 'Liver', place: 'Liver', organs: ['liver'], label: [174, 278, 'end'], view: 'gut', form: 'single',
      title: 'The liver works at a fixed pace.',
      body: 'The liver breaks alcohol down at roughly one standard drink per hour. Drinking faster than that lets alcohol build up in the blood. Coffee, water or a cold shower don’t speed it up.',
      analogy: 'Like a checkout with one cashier: if more people arrive, the line just gets longer.',
      lensCaption: 'Alcohol lining up to be broken down', scene: 'blood',
      path: [[238, 380], [237, 340], [234, 306], [228, 290]],
      lens: pad(scatter([[12, 50], [24, 50], [36, 50], [48, 50], [60, 50], [72, 50], [84, 50], [92, 40]], 13)) },
    { short: 'Brain', place: 'Brain', organs: ['brain'], label: [302, 68, 'start'], form: 'single',
      title: 'Meanwhile, the brain feels it.',
      body: 'Alcohol slows down communication between brain cells. That affects balance, reaction time and judgment. It can help you fall asleep but disrupts deeper sleep later in the night.',
      lensCaption: 'Alcohol slowing signals between brain cells', scene: 'none',
      path: [[236, 260], [250, 200], [250, 150], [250, 66]],
      lens: pad([{ x: 24, y: 50, w: 30, h: 30, r: '50%', bg: '#e3b9b0', border: 'none', o: 1 }, { x: 76, y: 50, w: 30, h: 30, r: '50%', bg: '#e3b9b0', border: 'none', o: 1 }, { x: 50, y: 50, w: 34, h: 4, r: '2px', bg: '#cf9a8e', border: 'none', o: .6 }, ...scatter([[42, 34], [58, 66], [50, 24], [40, 70]], 12)]) },
    { short: 'Kidneys', place: 'Kidneys', organs: ['kidneys', 'bladder'], label: [334, 346, 'start'], view: 'torso', form: 'single',
      title: 'You head to the bathroom more.',
      body: 'Alcohol blocks a hormone that tells the kidneys to hold on to water. So you pee more than you drank, which can leave you dehydrated the next day.',
      lensCaption: 'Water leaving the body with the alcohol', scene: 'blood',
      path: [[250, 100], [250, 200], [222, 300], [196, 340], [190, 352], [210, 420], [240, 500], [250, 514]],
      lens: pad([water(18, 44), water(34, 56), water(50, 44), water(66, 56), water(82, 44), bead(26, 66, 10), bead(58, 32, 10), bead(76, 68, 10)]) }
  ],
  sources: [
    { label: 'Canadian Centre on Substance Use and Addiction: Canada’s Guidance on Alcohol and Health', url: 'https://www.ccsa.ca/canadas-guidance-alcohol-and-health' },
    { label: 'NIAAA: Alcohol Metabolism', url: 'https://pubs.niaaa.nih.gov/publications/aa72/aa72.htm' }
  ],
  scope: 'A simplified picture for conversation. The rate the liver clears alcohol varies with body size, sex, genetics and liver health.'
};
