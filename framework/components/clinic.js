/* clinic.js — Bác sĩ Scratch: thẻ chỉ hiện triệu chứng; bấm .btn-cure mới hiện .clinic-cure. */
(() => {
  document.querySelectorAll('.clinic-card .btn-cure').forEach(btn => {
    onClick(btn, () => btn.closest('.clinic-card').classList.add('cured'));
  });
})();
