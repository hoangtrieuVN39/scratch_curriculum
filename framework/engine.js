/* engine.js — điều hướng slide dùng chung. Sửa ở đây rồi chạy `node tools/build.mjs`. */

/* ---------- Tiện ích dùng chung cho lab ---------- */
function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
function pickRandom(list) { return list[Math.floor(Math.random() * list.length)]; }
function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function bumpEl(el, cls = 'bump') { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
/* Chống chồng lượt chạy của lab bất đồng bộ:
   const run = createRunGuard();  const id = run.next();  await sleep(..);  if (!run.alive(id)) return; */
function createRunGuard() {
  let runId = 0;
  return { next: () => ++runId, cancel: () => { runId++; }, alive: id => id === runId };
}
/* Gắn handler click luôn chặn lan lên listener điều hướng. */
function onClick(target, handler) {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  if (!el) throw new Error('onClick: không tìm thấy phần tử ' + target);
  el.addEventListener('click', e => { e.stopPropagation(); handler(e); });
  return el;
}

const Deck = (() => {
  const data = JSON.parse(document.getElementById('deckData').textContent);
  /* Mọi vùng bấm được: click bên trong KHÔNG chuyển slide. Component mới → thêm selector vào đây
     hoặc gắn thuộc tính data-interactive cho container của lab. */
  const INTERACTIVE = [
    'button', 'a', 'input', 'select', 'textarea', 'label', 'code',
    '[data-interactive]', '.global-topbar', '.nav',
    '.anim-lab', '.game-lab', '.quiz-arena', '.arena-wrap', '.story-gen',
    '.clinic-card', '.k-card', '.award-grid', '.checklist.interactive'
  ].join(', ');
  const EDGE_RATIO = 0.2;
  const SWIPE_PX = 50;

  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  const progressBar = document.getElementById('progressBar');
  const counter = document.getElementById('counter');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const brandSub = document.getElementById('brandSub');
  const dotsEl = document.getElementById('dots');
  const listeners = [];
  let current = 0, hasNavigated = false;

  function render() {
    slides.forEach((s, i) => {
      s.classList.remove('active', 'prev', 'next');
      s.classList.add(i === current ? 'active' : i < current ? 'prev' : 'next');
      s.setAttribute('aria-hidden', String(i !== current));
    });
    progressBar.style.width = ((current + 1) / total) * 100 + '%';
    progressBar.setAttribute('aria-valuenow', current + 1);
    counter.textContent = (current + 1) + ' / ' + total;
    btnPrev.disabled = current === 0;
    btnNext.disabled = current === total - 1;
    brandSub.textContent = current === 0 || current === total - 1 ? '· Scratch' : data.brandSub;
    dotsEl.querySelectorAll('.dot').forEach(d => d.classList.toggle('active', Number(d.dataset.goto) === current));
  }
  function goTo(index) {
    if (index < 0 || index >= total || index === current) return;
    if (!hasNavigated) { hasNavigated = true; document.body.classList.add('presenting'); }
    const from = current;
    current = index;
    render();
    listeners.forEach(fn => fn(current, from));
  }
  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  dotsEl.innerHTML = slides.map((_, i) => `<button class="dot" data-goto="${i}" aria-label="Slide ${i + 1}"></button>`).join('');
  dotsEl.addEventListener('click', e => {
    const dot = e.target.closest('.dot');
    if (dot) { e.stopPropagation(); goTo(Number(dot.dataset.goto)); }
  });
  btnPrev.addEventListener('click', e => { e.stopPropagation(); prev(); });
  btnNext.addEventListener('click', e => { e.stopPropagation(); next(); });
  document.addEventListener('click', e => {
    if (e.target.closest(INTERACTIVE)) return;
    if (e.clientX < window.innerWidth * EDGE_RATIO) prev();
    else if (e.clientX > window.innerWidth * (1 - EDGE_RATIO)) next();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prev(); }
    else if (e.key === ' ' || e.key === 'Spacebar') { if (e.target.tagName !== 'BUTTON') { e.preventDefault(); next(); } }
    else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
    else if (e.key === 'End') { e.preventDefault(); goTo(total - 1); }
    else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleFullscreen(); }
  });

  const isFullscreen = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  function enterFullscreen() { const el = document.documentElement; (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el); }
  function exitFullscreen() { (document.exitFullscreen || document.webkitExitFullscreen)?.call(document); }
  function toggleFullscreen() { if (isFullscreen()) exitFullscreen(); else enterFullscreen(); }
  const onFsChange = () => document.body.classList.toggle('is-fullscreen', isFullscreen());
  document.addEventListener('fullscreenchange', onFsChange);
  document.addEventListener('webkitfullscreenchange', onFsChange);
  document.getElementById('btnFullscreen').addEventListener('click', e => { e.stopPropagation(); toggleFullscreen(); });
  document.getElementById('btnExitFs').addEventListener('click', e => { e.stopPropagation(); exitFullscreen(); });

  let touchStartX = 0;
  document.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  document.addEventListener('touchend', e => {
    if (e.target.closest(INTERACTIVE)) return;
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > SWIPE_PX) goTo(current + (diff < 0 ? 1 : -1));
  }, { passive: true });

  render();
  return {
    data, slides, total, goTo, next, prev,
    get current() { return current; },
    /* fn(index, fromIndex) chạy mỗi khi đổi slide — dùng để dừng/làm lại lab khi rời slide. */
    onChange(fn) { listeners.push(fn); }
  };
})();
