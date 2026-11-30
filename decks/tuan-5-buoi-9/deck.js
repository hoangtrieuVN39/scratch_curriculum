const SOUND_DURATION_MS = 1200;
const soundTag = document.getElementById('soundTag');
const soundFeedback = document.getElementById('soundFeedback');
const soundSprite = document.getElementById('soundSprite');
const soundGuard = createRunGuard();
onClick('soundStart', async () => { const run = soundGuard.next(); soundTag.textContent = '🔔 đang chạy song song'; soundFeedback.textContent = 'bắt đầu âm thanh → kịch bản làm tiếp ngay (mô phỏng, không có tiếng).'; soundSprite.classList.add('hop'); await sleep(SOUND_DURATION_MS); if (!soundGuard.alive(run)) return; soundSprite.classList.remove('hop'); soundTag.textContent = 'Đã xong'; });
onClick('soundReset', () => { soundGuard.next(); soundSprite.classList.remove('hop'); soundTag.textContent = 'Sẵn sàng'; soundFeedback.textContent = 'Đã làm lại lab.'; });
const waitSoundTag = document.getElementById('waitSoundTag');
const waitSoundFeedback = document.getElementById('waitSoundFeedback');
const waitSoundGuard = createRunGuard();
async function simulateWaiting(waiting) { const run = waitSoundGuard.next(); waitSoundTag.textContent = waiting ? '⏳ đang chờ' : '🔔 làm tiếp'; waitSoundFeedback.textContent = waiting ? 'Kịch bản đứng chờ tới khi âm thanh hết (mô phỏng, không có tiếng).' : 'Kịch bản chạy tiếp ngay sau khi bắt đầu âm thanh.'; if (waiting) { await sleep(SOUND_DURATION_MS); if (!waitSoundGuard.alive(run)) return; waitSoundTag.textContent = '✅ âm thanh đã hết'; waitSoundFeedback.textContent = 'Bây giờ khối sau mới được chạy.'; } }
onClick('soundWait', () => simulateWaiting(true));
onClick('soundParallel', () => simulateWaiting(false));
onClick('soundWaitReset', () => { waitSoundGuard.next(); waitSoundTag.textContent = 'Sẵn sàng'; waitSoundFeedback.textContent = 'Đã làm lại lab.'; });