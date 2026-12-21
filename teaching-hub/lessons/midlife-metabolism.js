const T = '#d98aa8';
const bd = (x, y, bg = T, w = 14, o = {}) => ({ x, y, w, h: w, r: '50%', bg, border: '2px solid #fff', o: 1, ...o });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const many = (pts, bg, w, o) => pts.map(([x, y]) => bd(x, y, bg, w, o));

export default {
  id: 'midlife-metabolism',
  title: 'Midlife hormones and your body',
  token: T,
  stops: [
    { short: 'Ovaries', place: 'Ovaries', organs: ['ovaries'], label: [316, 508, 'start'], view: 'torso', form: 'single',
      title: 'Estrogen starts to change.',
      body: 'In perimenopause, usually in your 40s, the ovaries make less estrogen and progesterone. Levels swing up and down for a few years, then settle low after menopause.',
      analogy: 'Estrogen acts on almost every part of the body, so when it drops, many systems notice.',
      lensCaption: 'Estrogen (pink) becoming less steady', scene: 'none',
      path: [[214, 508]],
      lens: pad([...many([[24, 34], [50, 28], [76, 36], [36, 58], [64, 60]], T, 16), ...many([[24, 78], [50, 80], [76, 76]], T, 16, { o: .3 })]) },
    { short: 'Brain + sleep', place: 'Brain', organs: ['brain'], label: [302, 68, 'start'], form: 'single',
      title: 'Hot flashes and broken sleep.',
      body: 'Estrogen helps the brain manage body temperature. As it drops, hot flashes and night sweats are common, and they often wake people up at night.',
      analogy: 'Poor sleep then turns up hunger signals, which can make eating feel harder to manage.',
      lensCaption: 'The brain’s thermostat becoming more sensitive', scene: 'none',
      path: [[226, 480], [236, 360], [250, 220], [250, 66]],
      lens: pad([{ x: 50, y: 50, w: 120, h: 90, r: '50%', bg: '#efdde0', border: 'none', o: 1 }, ...many([[36, 44], [60, 56]], T, 14), ...many([[50, 40], [44, 62], [64, 40]], '#e08a3a', 14)]) },
    { short: 'Belly fat', place: 'Around the middle', organs: ['bellyfat'], label: [354, 470, 'start'], view: 'torso', form: 'single',
      title: 'Fat shifts toward the middle.',
      body: 'Lower estrogen changes where the body stores fat, with more around the waist and organs. This can happen even when weight on the scale stays the same.',
      lensCaption: 'Fat cells gathering around the middle', scene: 'none',
      path: [[250, 140], [290, 320], [334, 470]],
      lens: pad(many([[24, 40], [44, 34], [64, 40], [82, 50], [32, 60], [54, 58], [74, 70], [42, 78]], '#f0d79a', 22)) },
    { short: 'Muscle', place: 'Muscles', organs: ['tissues'], label: [146, 656, 'end'], form: 'single',
      title: 'Muscle gets harder to keep.',
      body: 'Muscle naturally declines with age, and lower estrogen speeds this up. Less muscle means the body burns a little less energy at rest.',
      analogy: 'Strength training and enough protein spread across meals help hold on to muscle.',
      lensCaption: 'Muscle fibres getting thinner', scene: 'muscle',
      path: [[320, 470], [214, 560], [196, 656]],
      lens: pad(many([[24, 40], [50, 52], [76, 40]], '#c86d56', 14)) },
    { short: 'Bones', place: 'Bones', organs: ['bones'], label: [146, 690, 'end'], form: 'single',
      title: 'Bone loss speeds up.',
      body: 'Estrogen helps protect bone. Bone loss is fastest in the first years after menopause, which raises the risk of osteoporosis later on.',
      analogy: 'Calcium, vitamin D and weight-bearing exercise matter even more now.',
      lensCaption: 'Bone becoming less dense', scene: 'none',
      path: [[204, 640], [208, 690]],
      lens: pad([{ x: 50, y: 52, w: 150, h: 60, r: '999px', bg: '#f4efe1', border: '5px solid #cfc4a6', o: 1 }, ...many([[24, 52], [40, 46], [58, 58], [76, 48]], '#ffffff', 12)]) },
    { short: 'Heart', place: 'Heart', organs: ['heart'], label: [296, 226, 'start'], view: 'gut', form: 'single',
      title: 'Heart health needs more attention.',
      body: 'After menopause, LDL cholesterol often rises and blood sugar can run a little higher. Heart disease risk goes up, so this is a good time to check in on both.',
      lensCaption: 'More LDL cholesterol (gold) in the blood', scene: 'blood',
      path: [[208, 660], [228, 560], [240, 360], [262, 230]],
      lens: pad(many([[18, 44], [34, 56], [50, 44], [66, 56], [82, 44], [26, 64], [58, 36]], '#d3a84b', 15)) }
  ],
  sources: [
    { label: 'The Menopause Society (formerly NAMS): Menopause FAQs', url: 'https://menopause.org/patient-education/menopause-faqs' },
    { label: 'Society of Obstetricians and Gynaecologists of Canada: Menopause and U', url: 'https://www.menopauseandu.ca/' }
  ],
  scope: 'A simplified picture of common changes around menopause, for conversation. Experiences vary widely. Men see a slower, gradual decline in testosterone with age.'
};
