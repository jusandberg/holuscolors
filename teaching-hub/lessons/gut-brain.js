const T = '#b07aa0';
const sig = (x, y, bg = T, w = 14, o = {}) => ({ x, y, w, h: w, r: '50%', bg, border: '2px solid #fff', o: 1, ...o });
const bug = (x, y, bg) => ({ x, y, w: 18, h: 11, r: '999px', bg, border: '2px solid #fff', o: 1 });
const nerve = (x, y, w = 80, o = {}) => ({ x, y, w, h: 6, r: '999px', bg: '#d9b9cf', border: 'none', o: 1, ...o });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);

export default {
  id: 'gut-brain',
  title: 'How your gut and brain talk to each other',
  token: T,
  stops: [
    { short: 'Brain', place: 'Brain', organs: ['brain'], label: [302, 68, 'start'], form: 'single',
      title: 'Your brain and gut are always talking.',
      body: 'Messages travel both ways between your brain and gut, all day. Most of them go from the gut up to the brain.',
      analogy: 'This is why you can “feel” emotions in your stomach.',
      lensCaption: 'Signals moving up and down', scene: 'none',
      path: [[250, 66]],
      lens: pad([{ x: 50, y: 50, w: 120, h: 90, r: '50%', bg: '#efdde0', border: 'none', o: 1 }, sig(36, 40), sig(56, 52), sig(44, 64), sig(64, 36)]) },
    { short: 'Vagus nerve', place: 'Vagus nerve', organs: ['vagus'], label: [228, 200, 'end'], form: 'single',
      title: 'The vagus nerve is the main highway.',
      body: 'A long nerve called the vagus nerve runs from the brainstem down to the gut. It carries messages about fullness, stretch and what’s happening in the gut.',
      analogy: 'Like a phone line that’s always connected.',
      lensCaption: 'Messages travelling along the nerve', scene: 'none',
      path: [[242, 90], [240, 200], [232, 300]],
      lens: pad([nerve(50, 50, 120), sig(20, 50, T, 12), sig(44, 50, T, 12), sig(68, 50, T, 12), sig(90, 50, T, 12)]) },
    { short: 'Stress', place: 'Stomach', organs: ['stomach'], label: [334, 318, 'start'], view: 'gut', form: 'single',
      title: 'Stress shows up in your stomach.',
      body: 'When you’re stressed, the brain sends signals that can speed up or slow down digestion. That can mean butterflies, nausea, cramps or a change in bowel habits.',
      analogy: 'Calming the mind, through breathing, sleep or movement, can calm the gut too.',
      lensCaption: 'Stress signals reaching the stomach', scene: 'swirl',
      path: [[232, 300], [260, 300], [290, 314]],
      lens: pad([sig(24, 30, '#e0a83a'), sig(46, 24, '#e0a83a'), sig(70, 30, '#e0a83a'), sig(36, 60), sig(62, 64)]) },
    { short: 'Second brain', place: 'Small intestine', organs: ['intestine'], label: [322, 420, 'start'], view: 'gut', form: 'single',
      title: 'The gut has its own nervous system.',
      body: 'The gut wall contains hundreds of millions of nerve cells. They run digestion on their own, which is why it’s sometimes called the “second brain.” Most of the body’s serotonin is made in the gut, where it helps control gut movement.',
      lensCaption: 'A web of nerves in the gut wall', scene: 'villi',
      path: [[250, 392], [284, 402], [272, 415], [240, 417], [219, 430], [232, 439], [254, 437]],
      lens: pad([nerve(50, 24, 110), nerve(50, 42, 110), nerve(30, 33, 6, { w: 6, h: 30 }), nerve(70, 33, 6, { w: 6, h: 30 }), sig(30, 24, T, 10), sig(70, 42, T, 10), sig(50, 24, '#d3a84b', 10)]) },
    { short: 'Microbes', place: 'Large intestine', organs: ['colon'], label: [330, 440, 'start'], view: 'gut', form: 'single',
      title: 'Gut bacteria join the conversation.',
      body: 'Gut bacteria make compounds from fibre that send signals to the gut wall, the immune system and the vagus nerve. Researchers are still learning how much this affects mood.',
      lensCaption: 'Bacteria making signal compounds (gold)', scene: 'colon',
      path: [[222, 478], [195, 470], [195, 420], [198, 392], [214, 384], [250, 386]],
      lens: pad([bug(22, 30, '#6f91a2'), bug(52, 24, '#c86d56'), bug(80, 32, '#6f91a2'), bug(30, 60, '#c86d56'), bug(66, 64, '#6f91a2'), sig(40, 44, '#d3a84b', 9), sig(60, 46, '#d3a84b', 9), sig(48, 78, '#d3a84b', 9), sig(84, 54, '#d3a84b', 9)]) },
    { short: 'Back to the brain', place: 'Brain', organs: ['brain', 'vagus'], label: [302, 68, 'start'], form: 'single',
      title: 'The gut reports back.',
      body: 'Signals from the gut tell the brain when you’re full, when something’s wrong and how the gut is doing. Eating regularly, plenty of fibre and managing stress all help keep this line clear.',
      lensCaption: 'Gut signals arriving at the brain', scene: 'none',
      path: [[250, 382], [230, 320], [240, 200], [242, 90], [250, 66]],
      lens: pad([{ x: 50, y: 50, w: 120, h: 90, r: '50%', bg: '#efdde0', border: 'none', o: 1 }, sig(32, 46), sig(50, 36), sig(68, 50), sig(46, 62), sig(62, 66, '#d3a84b')]) }
  ],
  sources: [
    { label: 'Johns Hopkins Medicine: The brain–gut connection', url: 'https://www.hopkinsmedicine.org/health/wellness-and-prevention/the-brain-gut-connection' },
    { label: 'Carabotti M et al. The gut-brain axis. Ann Gastroenterol. 2015', url: 'https://pubmed.ncbi.nlm.nih.gov/25830558/' }
  ],
  scope: 'A simplified picture for conversation. Research on the gut microbiome and mood is still developing.'
};
