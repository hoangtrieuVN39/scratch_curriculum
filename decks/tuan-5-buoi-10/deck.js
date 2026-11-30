(() => {
  const feedback = document.querySelector('[data-sound-feedback]');
  document.querySelector('[data-sound-start]')?.addEventListener('click', e => { e.stopPropagation(); feedback.textContent = '🔔 Âm thanh bắt đầu; kịch bản làm tiếp ngay.'; });
  document.querySelector('[data-sound-wait]')?.addEventListener('click', e => { e.stopPropagation(); feedback.textContent = '⏳ Kịch bản đứng chờ đến khi âm thanh kết thúc.'; });
  const score = document.querySelector('[data-score]'); const note = document.querySelector('[data-note]'); const labFeedback = document.querySelector('[data-lab-feedback]'); let runId = 0; let points = 0;
  const reset = () => { runId++; points = 0; score.textContent = '⭐ Điểm: 0'; note.classList.remove('show'); labFeedback.textContent = 'Chọn khối rồi xem khi nào điểm được cộng.'; };
  const run = async wait => { const id = ++runId; note.classList.add('show'); labFeedback.textContent = wait ? '⏳ Đang chờ tiếng ting…' : '🔔 Tiếng ting chạy song song!'; if (wait) await sleep(700); if (id !== runId) return; points++; score.textContent = `⭐ Điểm: ${points}`; labFeedback.textContent = wait ? '✅ Âm thanh xong rồi mới cộng điểm.' : '✅ Điểm cộng ngay, kịch bản không đứng chờ.'; };
  document.querySelector('[data-quick-sound]')?.addEventListener('click', e => { e.stopPropagation(); run(false); });
  document.querySelector('[data-wait-sound]')?.addEventListener('click', e => { e.stopPropagation(); run(true); });
  document.querySelector('[data-reset-sound]')?.addEventListener('click', e => { e.stopPropagation(); reset(); });
})();