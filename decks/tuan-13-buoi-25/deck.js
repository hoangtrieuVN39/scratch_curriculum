(() => {
  const SCORE_STEP = 2, LIFE_LOSS = 1, WIN_SCORE = 10, LAB_DELAY_MS = 160;
  const scoreEl = document.getElementById('ruleScore'), feedback = document.getElementById('ruleFeedback');
  const guard = createRunGuard(); let score = 0, lives = 3;
  const render = () => { if (scoreEl) scoreEl.textContent = `Điểm: ${score} / ${WIN_SCORE} · Mạng: ${lives}`; };
  onClick('btnRuleScore', async () => { const run = guard.next(); await sleep(LAB_DELAY_MS); if (!guard.alive(run)) return; score += SCORE_STEP; render(); feedback.textContent = score >= WIN_SCORE ? '🎉 Đủ 10 điểm: thắng game!' : `Nhặt sao thành công: còn ${WIN_SCORE - score} điểm để thắng.`; });
  onClick('btnRuleHit', async () => { const run = guard.next(); await sleep(LAB_DELAY_MS); if (!guard.alive(run)) return; lives = Math.max(0, lives - LIFE_LOSS); render(); feedback.textContent = lives === 0 ? '💥 Hết mạng: thua game.' : `Chạm bẫy: còn ${lives} mạng.`; });
  onClick('btnRuleReset', () => { guard.next(); score = 0; lives = 3; render(); feedback.textContent = 'Đã làm lại: điểm và mạng trở về ban đầu.'; });
  onClick('btnIdeaGood', () => { document.getElementById('ideaStatus').textContent = '✅ Có thể kiểm tra'; document.getElementById('ideaFeedback').textContent = 'Điểm = 10 là điều kiện cụ thể, Scratch kiểm tra được.'; });
  onClick('btnIdeaBad', () => { document.getElementById('ideaStatus').textContent = '⚠️ Cần sửa'; document.getElementById('ideaFeedback').textContent = '“Chơi giỏi” chưa có con số; hãy viết Điểm = 10.'; });
  render();
})();