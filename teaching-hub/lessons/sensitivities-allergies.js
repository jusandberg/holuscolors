const T = '#d9443a';
const ab = (x, y, o = {}) => ({ x, y, w: 16, h: 16, r: '50% 50% 4px 4px', bg: '#6f91a2', border: '2px solid #fff', o: 1, ...o });
const al = (x, y, bg = T, w = 14, o = {}) => ({ x, y, w, h: w, r: '50%', bg, border: '2px solid #fff', o: 1, ...o });
const bug = (x, y, bg) => ({ x, y, w: 18, h: 11, r: '999px', bg, border: '2px solid #fff', o: 1 });
const gas = (x, y) => ({ x, y, w: 16, h: 16, r: '50%', bg: 'transparent', border: '3px solid #b9cbd4', o: 1 });
const H = { x: 50, y: 50, w: 0, h: 0, r: '50%', bg: T, border: 'none', o: 0 };
const pad = a => [...a, ...Array(Math.max(0, 12 - a.length)).fill(H)].slice(0, 12);
const piece = (x, y, w, h, bg) => ({ x, y, w, h, r: '42% 58% 50% 46%', bg, border: 'none', o: 1 });
const GUT = [[262, 374], [284, 390], [270, 404], [236, 404], [214, 414], [228, 428], [252, 428], [286, 440], [282, 456], [240, 456]];

export default {
  id: 'sensitivities-allergies',
  title: 'What happens when someone reacts to {food}',
  token: T,
  foods: [
    { id: 'peanut', name: 'Peanut allergy', food: 'peanuts', bite: 'a peanut', note: 'A food allergy is an immune reaction. Even a tiny amount can cause one.', colors: ['#c9a07a', '#b9875a'] },
    { id: 'lactose', name: 'Lactose intolerance', food: 'milk', bite: 'a glass of milk', note: 'Lactose intolerance is a digestion problem, not an allergy. The immune system isn’t involved.', colors: ['#f6f1e4', '#e3dccb'] },
    { id: 'celiac', name: 'Celiac disease', food: 'wheat', bite: 'a slice of bread', note: 'Celiac disease is an autoimmune condition triggered by gluten in wheat, barley and rye.', colors: ['#a8763e', '#e6cfa8'] },
    { id: 'fodmap', name: 'FODMAP sensitivity', food: 'onions and beans', bite: 'onions and beans', note: 'Some carbohydrates, called FODMAPs, can cause symptoms in people with a sensitive gut, such as IBS.', colors: ['#d8b0c4', '#9a5d50'] }
  ],
  stops: [
    { short: 'The meal', place: 'Mouth', organs: ['mouth'], label: [322, 126, 'start'], form: 'single',
      title: 'Someone eats {bite}.',
      body: 'Allergies, intolerances and sensitivities can all cause symptoms after eating. What’s happening in the body is very different for each.',
      analogy: '{note}',
      variants: { peanut: { body: 'With a peanut allergy, symptoms like itching or tingling in the mouth can start within minutes.' } },
      lensCaption: 'The food arriving', scene: 'none',
      path: [[250, 122]],
      lens: pad([piece(32, 36, 40, 30, 'food1'), piece(70, 62, 36, 28, 'food2'), al(30, 74, T, 12), al(70, 30, T, 12)]) },
    { short: 'Immune system', place: 'Immune system', organs: ['lymph', 'intestine'], label: [226, 330, 'end'], view: 'gut', form: 'single',
      title: 'Does the immune system react?',
      body: 'The gut is home to a large share of the body’s immune cells. They decide whether something is harmless or a threat.',
      variants: {
        peanut: { title: 'The immune system sounds the alarm.', body: 'In a food allergy, the immune system mistakes a food protein for a threat. Antibodies called IgE trigger cells to release histamine and other chemicals, fast.' },
        lactose: { title: 'No immune reaction.', body: 'In lactose intolerance, the immune system isn’t involved at all. The problem is a missing digestive enzyme.' },
        celiac: { title: 'The immune system attacks the gut lining.', body: 'In celiac disease, gluten sets off an immune reaction that damages the person’s own gut lining. This is an autoimmune response, and it’s different from an allergy.' },
        fodmap: { title: 'No immune alarm.', body: 'FODMAP sensitivity isn’t an allergy. The gut is more sensitive to normal digestion, often linked with IBS.' }
      },
      lensCaption: 'Immune cells checking what arrives', scene: 'none',
      path: [[250, 160], [262, 300], [250, 392], [262, 440], [250, 420], [240, 400]],
      lens: pad([ab(24, 34), ab(50, 28), ab(76, 36), al(36, 60, T, 12), al(64, 62, T, 12)]) },
    { short: 'Small intestine', place: 'Small intestine', organs: ['intestine'], label: [322, 420, 'start'], view: 'gut', form: 'single',
      title: 'What happens in the small intestine.',
      body: 'This is where most food is broken down and absorbed.',
      variants: {
        peanut: { body: 'The allergic reaction isn’t limited to the gut. Chemicals released by immune cells travel through the blood to the whole body.' },
        lactose: { title: 'Lactose isn’t broken down.', body: 'Many adults make less lactase, the enzyme that breaks down milk sugar. Undigested lactose moves on to the large intestine.' },
        celiac: { title: 'The lining gets damaged.', body: 'The tiny finger-like villi that absorb nutrients become flattened. This can lead to low iron, B12, calcium and other nutrients.' },
        fodmap: { title: 'Some carbs aren’t fully absorbed.', body: 'FODMAPs are poorly absorbed carbs found in foods like onions, garlic, beans and some fruits. They pull water into the gut and move on to the large intestine.' }
      },
      lensCaption: 'The gut lining', scene: 'villi',
      path: GUT,
      lens: pad([al(26, 26, T, 12), al(50, 22, T, 12), al(74, 28, T, 12)]) },
    { short: 'Large intestine', place: 'Large intestine', organs: ['colon'], label: [330, 440, 'start'], view: 'gut', form: 'single',
      title: 'What happens in the large intestine.',
      body: 'Gut bacteria ferment whatever reaches them.',
      variants: {
        peanut: { title: 'Not the main event.', body: 'Gut symptoms like cramps or vomiting can happen with an allergy, but the reaction is body-wide.' },
        lactose: { title: 'Bacteria ferment the lactose.', body: 'Gut bacteria ferment the undigested lactose, making gas. This causes bloating, cramps and sometimes diarrhea, usually 30 minutes to 2 hours after eating.' },
        celiac: { title: 'Symptoms vary a lot.', body: 'Some people have diarrhea, bloating or constipation. Others have few gut symptoms at all, which is why celiac disease can go undiagnosed.' },
        fodmap: { title: 'Bacteria ferment the FODMAPs.', body: 'Bacteria ferment the FODMAPs and make gas. Most people barely notice, but a sensitive gut feels it as bloating, pain or changes in bowel habits.' }
      },
      lensCaption: 'Bacteria fermenting what’s left', scene: 'colon',
      path: [[240, 454], [195, 470], [195, 420], [198, 392], [214, 384]],
      lens: pad([bug(22, 30, '#6f91a2'), bug(52, 24, '#c86d56'), bug(80, 32, '#6f91a2'), gas(36, 56), gas(60, 60), gas(80, 70), gas(46, 78)]) },
    { short: 'Symptoms', place: 'Whole body', organs: ['skin', 'lungs', 'brain'], label: [106, 284, 'end'], form: 'single',
      title: 'Where symptoms show up.',
      body: 'Symptoms can appear in the gut and elsewhere in the body.',
      variants: {
        peanut: { title: 'Allergies can affect the whole body.', body: 'Hives, swelling, trouble breathing, vomiting or a drop in blood pressure can happen within minutes. A severe reaction, called anaphylaxis, needs epinephrine right away.' },
        lactose: { title: 'Mostly gut symptoms.', body: 'Symptoms stay in the gut and depend on how much lactose is eaten. Many people handle small amounts, hard cheeses, yogurt or lactose-free milk well.' },
        celiac: { title: 'Effects can show up anywhere.', body: 'Tiredness, anemia, bone loss, skin rashes and headaches are all possible, because of poor absorption and ongoing inflammation.' },
        fodmap: { title: 'Uncomfortable, not dangerous.', body: 'Symptoms stay in the gut and depend on the amount eaten. They’re uncomfortable but don’t damage the gut.' }
      },
      lensCaption: 'Symptoms beyond the gut', scene: 'none',
      path: [[214, 384], [240, 300], [200, 230], [140, 240], [122, 282]],
      lens: pad([al(24, 34, '#e7a9a0', 20), al(50, 30, '#e7a9a0', 20), al(74, 40, '#e7a9a0', 20), al(40, 64, '#e7a9a0', 18)]) },
    { short: 'What helps', place: 'Brain', organs: ['brain'], label: [302, 68, 'start'], form: 'single',
      title: 'Getting the right answer matters.',
      body: 'Each one is managed differently, so a proper diagnosis comes first.',
      variants: {
        peanut: { title: 'Strict avoidance and a plan.', body: 'An allergist confirms the allergy. Management means avoiding the food completely, reading labels and carrying epinephrine.' },
        lactose: { title: 'Find your comfortable amount.', body: 'Most people don’t need to cut out dairy completely. Lactose-free products and lactase pills can help, and calcium needs can still be met.' },
        celiac: { title: 'Test before cutting out gluten.', body: 'Celiac disease is diagnosed with a blood test and gut biopsy while still eating gluten. Treatment is a strict, lifelong gluten-free diet.' },
        fodmap: { title: 'A guided low-FODMAP trial.', body: 'A dietitian-led low-FODMAP diet removes them for a short time, then brings them back one group at a time to find personal triggers.' }
      },
      lensCaption: 'Making a plan', scene: 'none',
      path: [[122, 282], [200, 120], [250, 66]],
      lens: pad([{ x: 50, y: 50, w: 120, h: 90, r: '50%', bg: '#efdde0', border: 'none', o: 1 }])
    }
  ],
  sources: [
    { label: 'Food Allergy Canada: Food allergy basics', url: 'https://foodallergycanada.ca/food-allergy-basics/' },
    { label: 'Canadian Celiac Association: Celiac disease', url: 'https://www.celiac.ca/gluten-related-disorders/celiac-disease/' },
    { label: 'Monash University: FODMAP diet', url: 'https://www.monashfodmap.com/about-fodmap-and-ibs/' }
  ],
  scope: 'A simplified picture for conversation. Suspected allergies and celiac disease should be assessed by a physician.'
};
