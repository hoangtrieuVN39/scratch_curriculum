const COSTUME_LIST = ['🧍', '🙆', '🤸', '🕺'];
const COSTUME_WAIT_MS = 400;
const COSTUME_STEPS = 4;
const costumeSprite = document.getElementById('costumeSprite');
const costumeTag = document.getElementById('costumeTag');
const costumeCount = document.getElementById('costumeCount');
const costumeFeedback = document.getElementById('costumeFeedback');
const costumeGuard = createRunGuard();
function showCostume(index) { const slot = index % COSTUME_LIST.length; costumeSprite.textContent = COSTUME_LIST[slot]; costumeTag.textContent = `trang phục ${slot + 1}`; costumeCount.textContent = `${index} / ${COSTUME_STEPS}`; }
onClick('costumeWait', async () => { const run = costumeGuard.next(); showCostume(0); costumeFeedback.textContent = 'Đang chạy: trang phục kế tiếp rồi đợi 0.4 giây…'; for (let i = 1; i <= COSTUME_STEPS; i++) { await sleep(COSTUME_WAIT_MS); if (!costumeGuard.alive(run)) return; showCostume(i); } costumeFeedback.textContent = '🎉 Có đợi: em nhìn thấy đủ từng dáng.'; });
onClick('costumeFast', () => { costumeGuard.next(); showCostume(COSTUME_STEPS); costumeFeedback.textContent = '⚡ Quên đợi: cả 4 lần đổi xảy ra trong nháy mắt, mắt chỉ kịp thấy trạng thái cuối.'; });
onClick('costumeReset', () => { costumeGuard.next(); showCostume(0); costumeFeedback.textContent = 'Đã làm lại: trang phục 1.'; });
const storyTag = document.getElementById('storyTag');
const storyFeedback = document.getElementById('storyFeedback');
const storyGuard = createRunGuard();
onClick('storyRun', async () => { const run = storyGuard.next(); const scenes = ['Cảnh 1: Mở đầu', 'Cảnh 2: Bất ngờ', 'Cảnh 3: Kết thúc']; for (const scene of scenes) { if (!storyGuard.alive(run)) return; storyTag.textContent = scene; storyFeedback.textContent = `${scene} — đợi để khán giả kịp xem…`; await sleep(COSTUME_WAIT_MS); } storyFeedback.textContent = '🎬 Câu chuyện chạy đủ 3 cảnh theo thứ tự.'; });
onClick('storySkip', () => { storyGuard.next(); storyTag.textContent = 'Cảnh 3: Kết thúc'; storyFeedback.textContent = '⚡ Bỏ đợi: cảnh chạy quá nhanh, khó theo dõi.'; });
onClick('storyReset', () => { storyGuard.next(); storyTag.textContent = 'Cảnh 1'; storyFeedback.textContent = 'Đã làm lại câu chuyện.'; });