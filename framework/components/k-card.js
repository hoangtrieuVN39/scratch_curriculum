/* k-card.js — thẻ kiến thức: nút .btn-reveal bật/tắt khối lệnh trong .k-reveal. */
(() => {
  document.querySelectorAll('.k-card .btn-reveal').forEach(btn => {
    const closedText = btn.textContent;
    onClick(btn, () => {
      const isOpen = btn.closest('.k-card').classList.toggle('open');
      btn.textContent = isOpen ? '🙈 Ẩn khối lệnh' : closedText;
    });
  });
})();
