const warmClone = document.getElementById('warmClone');
const warmFeedback = document.getElementById('warmFeedback');
const resetWarm = () => { warmClone.classList.remove('gone'); warmFeedback.textContent = 'Hãy chọn một đáp án.'; };
onClick('btnWarmYes', () => { warmFeedback.textContent = 'Chưa đúng: clone không tự biến mất.'; bumpEl(warmFeedback, 'shake'); });
onClick('btnWarmNo', () => { warmFeedback.textContent = 'Đúng! Phải dùng xóa bản sao này.'; bumpEl(warmFeedback, 'bounce'); });
onClick('btnWarmReset', resetWarm);
const cloneCount = document.getElementById('cloneCount');
const cloneFeedback = document.getElementById('cloneFeedback');
let cloneRun = createRunGuard();
async function runClone(clean) { const id = cloneRun.next(); let count = 0; cloneFeedback.textContent = clean ? 'Các clone được dọn ở cuối hành trình.' : 'Clone đang tích tụ…'; for (let i = 0; i < 5; i++) { await sleep(180); if (!cloneRun.alive(id)) return; count += clean ? 0 : 1; cloneCount.textContent = `${count} bản sao`; } cloneFeedback.textContent = clean ? 'Đúng: xóa bản sao này giữ sân khấu sạch.' : 'Chưa đúng: quên xóa làm game nặng dần.'; bumpEl(cloneFeedback, clean ? 'bounce' : 'shake'); }
onClick('btnCloneGood', () => runClone(true));
onClick('btnCloneBad', () => runClone(false));
onClick('btnCloneReset', () => { cloneRun.cancel(); cloneCount.textContent = '0 bản sao'; cloneFeedback.textContent = 'Bấm để xem bộ nhớ thay đổi.'; });
const fallSprite = document.getElementById('fallSprite'); const fallFeedback = document.getElementById('fallFeedback'); let fallRun = createRunGuard();
async function runFall() { const id = fallRun.next(); fallSprite.classList.remove('gone'); for (let i = 0; i < 5; i++) { await sleep(180); if (!fallRun.alive(id)) return; fallSprite.style.transform = `translateY(${i * 15}px)`; } fallSprite.classList.add('gone'); fallFeedback.textContent = 'Đã chạm đáy và xóa bản sao này.'; bumpEl(fallFeedback, 'bounce'); }
onClick('btnFallRun', runFall);
onClick('btnFallReset', () => { fallRun.cancel(); fallSprite.classList.remove('gone'); fallSprite.style.transform = ''; fallFeedback.textContent = 'Clone sẽ rơi rồi tự xóa.'; });