/* checklist.js — <ul class="checklist interactive" id="X" data-checklist data-done="câu chúc">;
   thanh tiến độ tùy chọn: [data-check-fill="X"], dòng trạng thái: [data-check-status="X"]. */
(() => {
  document.querySelectorAll('.checklist.interactive[data-checklist]').forEach(list => {
    const items = Array.from(list.querySelectorAll('li'));
    const fill = list.id ? document.querySelector(`[data-check-fill="${list.id}"]`) : null;
    const status = list.id ? document.querySelector(`[data-check-status="${list.id}"]`) : null;
    const doneText = list.dataset.done || '🎉 Tuyệt vời! Em đã hoàn thành tất cả!';
    function render() {
      const done = items.filter(li => li.classList.contains('checked')).length;
      if (fill) fill.style.width = (done / items.length) * 100 + '%';
      if (status) status.textContent = done === items.length ? doneText : `${done} / ${items.length} mục hoàn thành`;
    }
    items.forEach(li => onClick(li, () => { li.classList.toggle('checked'); render(); }));
    render();
  });
})();
