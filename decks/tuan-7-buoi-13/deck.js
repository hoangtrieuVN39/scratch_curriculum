const LOOP_STEP_MS = 180;
const loopGuard = createRunGuard();
function animateRepeat(sprite, feedback, count) { const run = loopGuard.next(); let i = 0; sprite.style.transform = 'translateX(0)'; const tick = () => { if (!loopGuard.alive(run)) return; i += 1; sprite.style.transform = `translateY(${i % 2 ? '-18px' : '0'})`; feedback.textContent = `Vòng ${i} / ${count}`; if (i < count) setTimeout(tick, LOOP_STEP_MS); else feedback.textContent = `Đã lặp đúng ${count} vòng rồi dừng.`; }; tick(); }
const warmSprite = document.getElementById('warmSprite'); const warmFeedback = document.getElementById('warmFeedback');
document.getElementById('warmRepeat')?.addEventListener('click', e => { e.stopPropagation(); animateRepeat(warmSprite, warmFeedback, 5); });
document.getElementById('warmForever')?.addEventListener('click', e => { e.stopPropagation(); warmFeedback.textContent = 'Liên tục đang chạy — hãy bấm Dừng.'; });
document.getElementById('warmStop')?.addEventListener('click', e => { e.stopPropagation(); loopGuard.next(); warmFeedback.textContent = 'Đã dừng vòng lặp.'; });
const repeatSprite = document.getElementById('repeatSprite'); const repeatFeedback = document.getElementById('repeatFeedback');
document.querySelectorAll('[data-repeat]').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); animateRepeat(repeatSprite, repeatFeedback, Number(btn.dataset.repeat)); }));
document.getElementById('repeatReset')?.addEventListener('click', e => { e.stopPropagation(); loopGuard.next(); repeatSprite.style.transform = 'translateY(0)'; repeatFeedback.textContent = 'Đã làm lại. Chọn số vòng.'; });
let foreverTimer = null;
const foreverSprite = document.getElementById('foreverSprite'); const foreverFeedback = document.getElementById('foreverFeedback');
function stopForever() { if (foreverTimer) clearInterval(foreverTimer); foreverTimer = null; foreverFeedback.textContent = 'Đã dừng — liên tục không tự dừng.'; }
document.getElementById('foreverRun')?.addEventListener('click', e => { e.stopPropagation(); stopForever(); let x = 0; foreverFeedback.textContent = 'Đang chạy liên tục…'; foreverTimer = setInterval(() => { x = (x + 8) % 220; foreverSprite.style.transform = `translateX(${x}px)`; }, LOOP_STEP_MS); });
document.getElementById('foreverStop')?.addEventListener('click', e => { e.stopPropagation(); stopForever(); });
document.getElementById('foreverReset')?.addEventListener('click', e => { e.stopPropagation(); stopForever(); foreverSprite.style.transform = 'translateX(0)'; foreverFeedback.textContent = 'Đã làm lại.'; });
let untilTimer = null; const untilSprite = document.getElementById('untilSprite'); const untilFeedback = document.getElementById('untilFeedback');
document.getElementById('untilRun')?.addEventListener('click', e => { e.stopPropagation(); if (untilTimer) clearInterval(untilTimer); let x = 0; untilFeedback.textContent = 'Đang kiểm tra điều kiện chạm ⭐…'; untilTimer = setInterval(() => { x += 10; untilSprite.style.transform = `translateX(${x}px)`; if (x >= 180) { clearInterval(untilTimer); untilTimer = null; untilFeedback.textContent = 'Điều kiện đúng: đã chạm ⭐, vòng lặp dừng.'; } }, LOOP_STEP_MS); });
document.getElementById('untilReset')?.addEventListener('click', e => { e.stopPropagation(); clearInterval(untilTimer); untilTimer = null; untilSprite.style.transform = 'translateX(0)'; untilFeedback.textContent = 'Khi chạm ⭐, vòng lặp kết thúc.'; });