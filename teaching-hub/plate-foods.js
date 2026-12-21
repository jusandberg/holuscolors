// Food drawings for Plate Builder, in the hōlus. website style: soft top-to-bottom shading, no outlines, small shines.
window.FOOD = (() => {
  const G = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const sh = (cx, cy, r, o = .35) => `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .7}" fill="#fff" opacity="${o}"/>`;
  const svg = (defs, body) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs>${defs}</defs>${body}</svg>`);
  const bowl = (fill, top) => `<path d="M7 32 L57 32 C57 47 46 57 32 57 C18 57 7 47 7 32Z" fill="url(#bw)"/><ellipse cx="32" cy="32" rx="25" ry="6.5" fill="${fill}"/>${top}<path d="M12 40 C16 48 24 52 32 52" stroke="#fff" stroke-width="2" opacity=".5" fill="none" stroke-linecap="round"/>`;
  const BW = G('bw', '#f6f3ee', '#d8d1c4');
  const dots = (pts, r, c) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
  const grains = (pts, c) => pts.map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.2" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('');
  return {
    'Broccoli': svg(G('s', '#cfdcaa', '#93ab6c') + G('f', '#94b56e', '#4d7638'),
      `<path d="M27 36 L37 36 L35 58 Q32 61 29 58Z" fill="url(#s)"/>` + [[21, 31, 11], [32, 22, 12], [43, 31, 11], [29, 36, 9], [37, 36, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#f)"/>`).join('') + sh(27, 17, 4) + sh(17, 27, 3)),
    'Carrots': svg(G('o', '#f3b682', '#d8783a') + G('g', '#a9c48e', '#5f8a4a'),
      `<path d="M13 20 Q20 15 27 20 L21 59 Q20 61 19 59Z" fill="url(#o)"/><path d="M35 17 Q42 12 49 18 L39 59 Q38 61 37 58Z" fill="url(#o)"/><path d="M20 18 L15 6 M20 18 L21 4 M20 18 L27 7 M42 15 L38 3 M42 15 L45 2 M42 15 L50 6" stroke="url(#g)" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M16 30 h5 M18 40 h4 M37 28 h6 M38 38 h5 M37 48 h4" stroke="#fff" stroke-width="1.6" opacity=".45" stroke-linecap="round"/>`),
    'Leafy greens': svg(G('l', '#bcd5a2', '#6c9750') + G('l2', '#a2c28c', '#4c7638'),
      `<path d="M30 59 C8 51 6 23 20 8 C33 20 39 41 30 59Z" fill="url(#l)"/><path d="M34 59 C55 49 59 24 46 11 C33 22 27 43 34 59Z" fill="url(#l2)"/><path d="M30 57 C25 42 22 26 20 11 M34 57 C38 42 42 27 46 14 M24 34 l-7 -5 M26 44 l-7 -3 M40 34 l8 -5 M38 44 l7 -3" stroke="#fff" stroke-width="1.5" opacity=".45" fill="none" stroke-linecap="round"/>`),
    'Red pepper': svg(G('r', '#ea8b80', '#bf463e') + G('st', '#a3b88e', '#5f7a4a'),
      `<path d="M18 24 C9 30 11 52 22 56 C27 58 30 54 32 54 C34 54 37 58 42 56 C53 52 55 30 46 24 C40 20 36 22 32 24 C28 22 24 20 18 24Z" fill="url(#r)"/><path d="M30 24 C30 16 34 12 39 12 L39 16 C35.5 17 34 20 34 24Z" fill="url(#st)"/><path d="M32 30 C31 40 31 46 32 52" stroke="#fff" stroke-width="1.6" opacity=".3" fill="none"/>` + sh(22, 33, 4.5)),
    'Berries': svg(G('b', '#8c9ca4', '#3b5562') + G('bl', '#aab5a7', '#6a7b66'),
      `<circle cx="23" cy="41" r="13" fill="url(#b)"/><circle cx="42" cy="37" r="11" fill="url(#b)"/><circle cx="34" cy="53" r="9" fill="url(#b)"/><path d="M19 29 l4 3 l4 -3 M38 27 l4 3 l4 -3 M30 45 l4 3 l4 -3" stroke="#eef2f4" stroke-width="2" fill="none" opacity=".85"/><path d="M40 26 C44 15 55 11 60 13 C57 23 48 27 40 26Z" fill="url(#bl)"/>` + sh(17, 38, 4) + sh(37, 34, 3.4) + sh(30, 51, 2.6)),
    'Apple': svg(G('a', '#e7a092', '#b9574a') + G('lf', '#aab5a7', '#6a7b66'),
      `<path d="M32 20 C24 14 9 18 9 34 C9 51 22 60 32 56 C42 60 55 51 55 34 C55 18 40 14 32 20Z" fill="url(#a)"/><path d="M32 21 C32 14 34 10 37 7" stroke="#7a5a3a" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M35 14 C41 5 51 7 54 11 C47 18 39 18 35 14Z" fill="url(#lf)"/>` + sh(21, 30, 5.5)),
    'Squash': svg(G('q', '#f2d29a', '#d79e4e'),
      `<path d="M28 9 C36 8 39 14 38 22 C37 29 47 34 47 46 C47 56 39 60 32 60 C25 60 16 56 16 46 C16 34 27 29 26 22 C25 14 22 10 28 9Z" fill="url(#q)"/><rect x="29.5" y="3" width="5" height="8" rx="2" fill="#8a7a5a"/><path d="M27 28 C24 36 23 48 26 56" stroke="#fff" stroke-width="1.6" opacity=".35" fill="none"/>` + sh(24, 42, 4.5)),
    'Chicken': svg(G('m', '#e6bf94', '#b98250'),
      `<path d="M37 37 L51 51" stroke="#efe6d4" stroke-width="7" stroke-linecap="round"/><circle cx="53" cy="48" r="4.6" fill="#f6efe2"/><circle cx="48.5" cy="54" r="4.6" fill="#f6efe2"/><path d="M13 30 C9 15 26 5 39 13 C49 20 47 34 37 40 C28 45 17 42 13 30Z" fill="url(#m)"/>` + sh(21, 18, 4.5)),
    'Salmon': svg(G('sa', '#f4b8a0', '#de7c5a'),
      `<path d="M7 35 C13 22 34 17 57 24 C59 32 57 40 53 45 C34 51 15 49 7 35Z" fill="url(#sa)"/><path d="M19 25 C23 32 23 40 19 47 M29 22 C33 30 33 41 29 49 M39 21 C43 30 43 42 39 49 M48 23 C51 30 51 40 48 46" stroke="#fff" stroke-width="2.4" opacity=".55" fill="none" stroke-linecap="round"/>`),
    'Eggs': svg(G('e', '#fdf9f0', '#e4d6ba'),
      `<ellipse cx="24" cy="36" rx="12.5" ry="16.5" fill="url(#e)"/><ellipse cx="42" cy="41" rx="11" ry="14.5" fill="url(#e)"/>` + sh(19, 28, 3.6, .6) + sh(37, 34, 3.2, .6)),
    'Tofu': svg(G('t', '#f8f2e2', '#ddcda6'),
      `<rect x="21" y="9" width="22" height="22" rx="4" fill="url(#t)"/><rect x="9" y="32" width="22" height="22" rx="4" fill="url(#t)"/><rect x="33" y="32" width="22" height="22" rx="4" fill="url(#t)"/>` + dots([[27, 15], [37, 23], [15, 38], [24, 47], [39, 39], [48, 47]], 1.1, '#cbb98c')),
    'Lentils': svg(BW, bowl('#c98a6a', dots([[18, 31], [24, 33], [30, 30], [36, 33], [42, 31], [47, 33], [27, 35], [39, 35], [33, 32]], 1.9, '#9a5a42'))),
    'Greek yogurt': svg(BW, bowl('#fbf8f2', '<path d="M22 32 C26 28 34 36 40 31 C44 28 46 32 44 33" stroke="#e3dccb" stroke-width="2.4" fill="none" stroke-linecap="round"/>')),
    'Brown rice': svg(BW, bowl('#e3cba2', grains([[18, 31, 20], [24, 34, -30], [30, 30, 10], [36, 33, 40], [42, 31, -10], [46, 34, 30], [28, 35, 60], [38, 29, -40], [33, 34, 0]], '#c9a66b'))),
    'Quinoa': svg(BW, bowl('#ead9b4', dots([[17, 31], [21, 33], [25, 30], [29, 34], [33, 31], [37, 34], [41, 30], [45, 33], [49, 31], [27, 32], [35, 29], [43, 35], [31, 36]], 1.5, '#c9a96a'))),
    'Whole-grain bread': svg(G('cr', '#c9955c', '#94643a') + G('cb', '#f2e0bd', '#e2c690'),
      `<path d="M13 22 C12 9 52 9 51 22 C55 26 53 31 49 31 L49 57 L15 57 L15 31 C11 31 9 26 13 22Z" fill="url(#cr)"/><path d="M18 24 C17 15 47 15 46 24 C49 27 47 30 45 31 L45 53 L19 53 L19 31 C17 30 15 27 18 24Z" fill="url(#cb)"/>` + dots([[25, 28], [36, 26], [30, 38], [40, 42], [24, 46], [34, 48]], 1.3, '#b98a52')),
    'Oats': svg(BW, bowl('#efe2c4', grains([[18, 31, 30], [25, 34, -20], [31, 30, 50], [37, 34, -40], [43, 31, 15], [47, 34, -60], [28, 33, 80], [40, 29, 0]], '#cdb27e').replace(/rx="2.6" ry="1.2"/g, 'rx="3.4" ry="2"'))),
    'Whole-wheat pasta': svg(G('p', '#e9c27a', '#c08f45'),
      [[20, 24, -30], [40, 22, 25], [30, 40, 70], [18, 48, 15], [44, 46, -40]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-13" y="-5.5" width="26" height="11" rx="3.5" fill="url(#p)"/><path d="M-8 -5 L-6 5 M-2 -5 L0 5 M4 -5 L6 5" stroke="#fff" stroke-width="1.3" opacity=".45"/></g>`).join(''))
  };
})();
