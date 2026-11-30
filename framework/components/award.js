/* award.js — huy hiệu bấm để trao (bật/tắt .lit). */
(() => {
  document.querySelectorAll('.award').forEach(btn => onClick(btn, () => btn.classList.toggle('lit')));
})();
