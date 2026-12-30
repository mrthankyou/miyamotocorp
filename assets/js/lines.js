// Every line of text has at most 10 words. Code blocks are in code.js.
// The column width does most of the work. This adds a break after word 10 when short words fit an 11th.
(function () {
  const MAX = 10, SEL = '.text p, .text li, .summary, .note, figcaption, h1, h2';
  function firstExtraWord(el) {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node, top = null, count = 0, gap = true;
    while ((node = walk.nextNode())) {
      for (const part of node.data.matchAll(/\s+|\S+/g)) {
        if (/\s/.test(part[0])) { gap = true; continue; }
        if (!gap) continue;            // same word, split by a link or code tag
        gap = false;
        const r = document.createRange();
        r.setStart(node, part.index); r.setEnd(node, part.index + 1);
        const box = r.getBoundingClientRect();
        if (top === null || box.top > top + box.height * 0.6) { top = box.top; count = 0; }
        if (++count > MAX) return r;
      }
    }
    return null;
  }
  function run() {
    document.querySelectorAll('br.cap').forEach(b => { const p = b.parentNode; b.remove(); p.normalize(); });
    document.querySelectorAll(SEL).forEach(el => {
      for (let i = 0; i < 60; i++) {
        const r = firstExtraWord(el);
        if (!r) break;
        const br = document.createElement('br'); br.className = 'cap';
        r.collapse(true); r.insertNode(br);
      }
    });
  }
  let width = 0, timer;
  const start = () => { width = innerWidth; run(); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(start);
  addEventListener('resize', () => {
    if (innerWidth === width) return;
    clearTimeout(timer); timer = setTimeout(start, 150);
  });
})();
