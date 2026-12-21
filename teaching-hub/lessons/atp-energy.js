// Cell-level topic. Opens in Cell Explorer.dc.html. Parts: vessel, door, cytoplasm, nucleus, mito, krebs, chain, synthase, muscle
export default {
  id: 'atp-energy',
  title: 'How {food} becomes energy',
  fuels: [
    { id: 'glucose', name: 'Carbs → glucose', food: 'carbohydrate', color: '#6f91a2' },
    { id: 'fat', name: 'Fat → fatty acids', food: 'fat', color: '#d3a84b' },
    { id: 'protein', name: 'Protein → amino acids', food: 'protein', color: '#c86d56' }
  ],
  stops: [
    { short: 'Arrives', place: 'Cell door', parts: ['vessel', 'door'], label: [128, 250, 'start'], view: 'cell',
      form: { glucose: 'hex', fat: 'zig', protein: 'bead' },
      title: 'Fuel arrives at the cell.',
      analogy: 'Every cell runs on one energy currency, called ATP.',
      variants: {
        glucose: { title: 'Glucose arrives at a muscle cell.', body: 'After a meal, glucose travels in the blood. Insulin helps open doors in the cell’s outer wall so it can get inside.' },
        fat: { title: 'Fatty acids arrive at a muscle cell.', body: 'Fat from a meal, or from your body’s stores, travels in the blood as fatty acids. They pass through the cell’s outer wall.' },
        protein: { title: 'Amino acids arrive at a muscle cell.', body: 'Amino acids are mostly used for building. When there are extra, or the body is short on other fuel, some are used for energy.' }
      },
      path: [[40, 300], [118, 300], [170, 318]] },
    { short: 'First cut', place: 'Inside the cell', parts: ['cytoplasm'], label: [300, 400, 'start'], view: 'cell',
      form: { glucose: 'pieces', fat: 'pieces', protein: 'bead' },
      variants: {
        glucose: { title: 'Glucose is split in half.', body: 'In the watery inside of the cell, glucose is split into two smaller pieces. This makes a little ATP straight away, without any oxygen.', analogy: 'This quick, oxygen-free step is what powers a short sprint.' },
        fat: { title: 'Fatty acids are chopped into small pieces.', body: 'Fatty acids are carried into the mitochondria and chopped, two carbons at a time, into small pieces. A long fatty acid makes many pieces, which is why fat holds so much energy.' },
        protein: { title: 'The nitrogen comes off first.', body: 'Before an amino acid can be used as fuel, its nitrogen is removed. The liver turns that nitrogen into urea, which leaves in urine. What’s left can be burned.' }
      },
      path: [[230, 330], [300, 360]] },
    { short: 'Power plant', place: 'Mitochondria', parts: ['mito', 'krebs'], label: [500, 400, 'start'], view: 'mito', form: 'pieces',
      title: 'Into the cell’s power plant.',
      body: 'Every fuel ends up as the same small pieces inside the mitochondria. A cycle of reactions takes them apart and pulls off energy-rich electrons. The carbon leaves as carbon dioxide, which you breathe out.',
      analogy: 'Like a mill wheel: fuel goes in, carbon dioxide comes out, energy is captured.',
      path: [[380, 340], [455, 330], [470, 300], [500, 285]] },
    { short: 'Oxygen', place: 'Inner membrane', parts: ['mito', 'chain'], label: [560, 225, 'start'], view: 'mito', form: 'electron',
      title: 'Oxygen catches the electrons.',
      body: 'The electrons are passed along a chain of proteins in the inner membrane. Each hand-off powers a pump. At the end, oxygen you breathed in collects the electrons and becomes water.',
      analogy: 'This is why you breathe harder during exercise: your muscles need more oxygen to make more energy.',
      path: [[560, 262], [600, 258], [640, 258], [680, 262]] },
    { short: 'ATP', place: 'ATP synthase', parts: ['mito', 'synthase'], label: [672, 430, 'start'], view: 'mito', form: 'atp',
      title: 'A tiny turbine makes ATP.',
      body: 'The pumps build up pressure across the membrane. As it flows back through a protein called ATP synthase, the protein spins like a turbine and makes ATP.',
      analogy: 'Like water turning a mill wheel.',
      path: [[690, 300], [650, 372]] },
    { short: 'Movement', place: 'Muscle fibres', parts: ['muscle'], label: [470, 540, 'start'], view: 'cell', form: 'atp',
      title: 'ATP powers everything you do.',
      body: 'Muscle fibres spend ATP to contract. Your heart, brain and every other cell spend it too. Used ATP is recharged again and again, so you recycle roughly your own body weight in ATP each day.',
      variants: {
        glucose: { analogy: 'One glucose makes about 30 ATP.' },
        fat: { analogy: 'One long fatty acid makes over 100 ATP, which is why fat is the body’s big energy store.' },
        protein: { analogy: 'Protein is a backup fuel. Using it for energy leaves less for building and repair.' }
      },
      path: [[600, 470], [520, 505]] }
  ],
  sources: [
    { label: 'OpenStax Biology 2e: Cellular Respiration', url: 'https://openstax.org/books/biology-2e/pages/7-introduction' },
    { label: 'NCBI Bookshelf: Biochemistry, Electron Transport Chain', url: 'https://www.ncbi.nlm.nih.gov/books/NBK526105/' }
  ],
  scope: 'A simplified picture for conversation. ATP yields are approximate and vary with conditions.'
};
