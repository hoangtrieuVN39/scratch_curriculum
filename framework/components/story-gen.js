/* story-gen.js — Máy gợi ý (Slot Machine) 3 guồng. Markup: <div class="story-gen" data-slot="KEY"></div>
   Dữ liệu deck.json: "slots": { "KEY": { "title": "🎲 ...", "button": "🎰 QUAY!", "labels": [3 nhãn],
     "reels": [[...],[...],[...]], "banner": "html có {0} {1} {2}" } } */
(() => {
  const SPIN_MS = 900, STAGGER_MS = 350, TICK_MS = 80;
  const fill = (tpl, vals) => tpl.replace(/\{(\d)\}/g, (_, i) => vals[i]);
  document.querySelectorAll('[data-slot]').forEach(root => {
    const cfg = Deck.data.slots?.[root.dataset.slot];
    if (!cfg) throw new Error('story-gen: thiếu dữ liệu deck.json slots.' + root.dataset.slot);
    root.classList.add('story-gen');
    const first = cfg.reels.map(r => r[0]);
    root.insertAdjacentHTML('afterbegin', `
      <div class="anim-lab-title" style="color:#9a3412;">${cfg.title}</div>
      <div class="story-reels">${cfg.labels.map((label, i) =>
        `<div class="story-reel"><span class="story-reel-label">${label}</span><span class="story-reel-val">${first[i]}</span></div>`).join('')}</div>
      <button class="btn-spin">${cfg.button || '🎰 QUAY Ý TƯỞNG MỚI!'}</button>
      <div class="story-banner">${fill(cfg.banner, first)}</div>`);
    const reels = Array.from(root.querySelectorAll('.story-reel'));
    const btn = root.querySelector('.btn-spin'), banner = root.querySelector('.story-banner');
    function spin(i, stopAfter) {
      const el = reels[i], val = el.querySelector('.story-reel-val');
      el.classList.remove('landed'); el.classList.add('spinning');
      const ticker = setInterval(() => { val.textContent = pickRandom(cfg.reels[i]); }, TICK_MS);
      return new Promise(resolve => setTimeout(() => {
        clearInterval(ticker);
        const finalVal = pickRandom(cfg.reels[i]);
        val.textContent = finalVal;
        el.classList.remove('spinning'); el.classList.add('landed');
        resolve(finalVal);
      }, stopAfter));
    }
    onClick(btn, async () => {
      btn.disabled = true;
      const vals = await Promise.all(reels.map((_, i) => spin(i, SPIN_MS + i * STAGGER_MS)));
      banner.innerHTML = fill(cfg.banner, vals);
      btn.disabled = false;
    });
  });
})();
