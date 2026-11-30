const PRACTICE_STEP_MS = 180;
const practiceGuard = createRunGuard();
function runPractice(sprite, feedback, count) { const run = practiceGuard.next(); let i = 0; const tick = () => { if (!practiceGuard.alive(run)) return; i += 1; sprite.style.transform = `translateY(${i % 2 ? '-16px' : '0'})`; feedback.textContent = `Vòng ${i} / ${count}`; if (i < count) setTimeout(tick, PRACTICE_STEP_MS); else feedback.textContent = `Đã chạy đủ ${count} vòng.`; }; tick(); }
const warmSprite = document.getElementById('warmSprite14'); const warmFeedback = document.getElementById('warmFeedback14');
document.getElementById('warmRepeat14')?.addEventListener('click', e => { e.stopPropagation(); runPractice(warmSprite, warmFeedback, 3); });
document.getElementById('warmForever14')?.addEventListener('click', e => { e.stopPropagation(); warmFeedback.textContent = 'Liên tục đang chạy — bấm Dừng để kết thúc.'; });
document.getElementById('warmStop14')?.addEventListener('click', e => { e.stopPropagation(); practiceGuard.next(); warmFeedback.textContent = 'Đã dừng.'; });
let bounceTimer = null; const bounceSprite = document.getElementById('bounceSprite'); const bounceFeedback = document.getElementById('bounceFeedback');
function stopBounce() { clearInterval(bounceTimer); bounceTimer = null; bounceFeedback.textContent = 'Đã dừng — liên tục không tự dừng.'; }
document.getElementById('bounceRun')?.addEventListener('click', e => { e.stopPropagation(); stopBounce(); let x = 0; let direction = 1; bounceFeedback.textContent = 'Bóng đang chạy và bật lại nếu chạm cạnh…'; bounceTimer = setInterval(() => { x += direction * 8; if (x >= 210 || x <= 0) direction *= -1; bounceSprite.style.transform = `translateX(${x}px)`; }, PRACTICE_STEP_MS); });
document.getElementById('bounceStop')?.addEventListener('click', e => { e.stopPropagation(); stopBounce(); });
document.getElementById('bounceReset')?.addEventListener('click', e => { e.stopPropagation(); stopBounce(); bounceSprite.style.transform = 'translateX(0)'; bounceFeedback.textContent = 'Đã làm lại.'; });