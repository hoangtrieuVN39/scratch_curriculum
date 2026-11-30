/* KHỞI ĐỘNG — GAME LAB */
const GAME_BASE_APPEAL = 10;
const GAME_FEATURE_APPEAL = 30;
const GAME_FEEDBACKS = [
  'Game A đang "trần trụi": không nút, không nhạc, không tiếng. Bật thử từng công tắc nhé!',
  'Có thêm 1 lớp áo rồi! Game bắt đầu thú vị hơn một chút.',
  'Hai lớp áo — trông ra dáng một trò chơi thật sự rồi đấy!',
  '🎉 Đủ 3 lớp áo! Đây chính là Game B — cuốn hút hết cỡ. Hôm nay em làm được y hệt!'
];
const gameStage = document.getElementById('gameStage');
const gsPlay = document.getElementById('gsPlay');
const meterFill = document.getElementById('meterFill');
const meterValue = document.getElementById('meterValue');
const gameFeedback = document.getElementById('gameFeedback');
const gameFeatures = { play: false, music: false, ting: false };
let gameStarted = false;
function renderGameLab() {
  const count = Object.values(gameFeatures).filter(Boolean).length;
  const appeal = GAME_BASE_APPEAL + count * GAME_FEATURE_APPEAL;
  gameStage.classList.toggle('wait-play', gameFeatures.play && !gameStarted);
  gameStage.classList.toggle('running', !gameFeatures.play || gameStarted);
  gameStage.classList.toggle('has-music', gameFeatures.music);
  gameStage.classList.toggle('has-ting', gameFeatures.ting);
  meterFill.style.width = appeal + '%';
  meterValue.textContent = appeal + '%';
  gameFeedback.textContent = GAME_FEEDBACKS[count];
  document.querySelectorAll('.sw').forEach(sw => sw.classList.toggle('on', gameFeatures[sw.dataset.feature]));
}
document.querySelectorAll('.sw').forEach(sw => {
  sw.addEventListener('click', e => {
    e.stopPropagation();
    const key = sw.dataset.feature;
    gameFeatures[key] = !gameFeatures[key];
    if (key === 'play') gameStarted = false;
    renderGameLab();
  });
});
gsPlay.addEventListener('click', e => { e.stopPropagation(); gameStarted = true; renderGameLab(); });
renderGameLab();
/* PHÒNG THÍ NGHIỆM PHÁT TIN */
const BC_STAGGER_MS = 350;
const BC_AWAKE_TEXT = ['🏃 nhận tin → chạy!', '⭐ nhận tin → rơi!', '🎵 nhận tin → bật nhạc!'];
const bcWave = document.getElementById('bcWave');
const bcNodes = [0, 1, 2].map(i => document.getElementById('bcNode' + i));
const bcFeedback = document.getElementById('bcFeedback');
let bcRunId = 0;
function resetBc() {
  bcRunId++;
  bcWave.classList.remove('show');
  bcNodes.forEach(node => {
    node.classList.remove('awake', 'deaf');
    node.querySelector('.bc-status').textContent = '😴 đang chờ';
  });
  bcFeedback.textContent = 'Bấm thử 2 nút đầu để so sánh: tên tin đúng và tên tin gõ sai chữ hoa!';
}
async function runBroadcast(isCorrect) {
  resetBc();
  const runId = bcRunId;
  bcWave.textContent = isCorrect ? '📢 phát tin BatDau' : '📢 phát tin Batdau';
  bcWave.classList.add('show');
  for (let i = 0; i < bcNodes.length; i++) {
    await sleep(BC_STAGGER_MS);
    if (runId !== bcRunId) return;
    const node = bcNodes[i];
    node.classList.add(isCorrect ? 'awake' : 'deaf');
    node.querySelector('.bc-status').textContent = isCorrect ? BC_AWAKE_TEXT[i] : '🙉 không nghe thấy';
  }
  bcFeedback.innerHTML = isCorrect
    ? '<span style="color:#15803d;">🎉 Cả 3 sprite nhận được tin <code>BatDau</code> và bắt đầu làm việc!</span>'
    : '<span style="color:#dc2626;">⚠️ Khối <code>khi nhận [BatDau]</code> không khớp <code>Batdau</code> — không sprite nào nhận được tin. Tên tin phải giống hệt nhau!</span>';
}
document.getElementById('btnBcOk').addEventListener('click', e => { e.stopPropagation(); runBroadcast(true); });
document.getElementById('btnBcBad').addEventListener('click', e => { e.stopPropagation(); runBroadcast(false); });
document.getElementById('btnBcReset').addEventListener('click', e => { e.stopPropagation(); resetBc(); });
/* PHÒNG THÍ NGHIỆM ÂM THANH */
const SND_STEP_MS = 280;
const SND_TING_MS = 1300;
const SND_APPLE_Y = [4, 28, 52, 76];
const sndApple = document.getElementById('sndApple');
const sndScore = document.getElementById('sndScore');
const sndBadge = document.getElementById('sndBadge');
const sndNote = document.getElementById('sndNote');
const sndFeedback = document.getElementById('sndFeedback');
const sndButtons = [document.getElementById('btnSndStart'), document.getElementById('btnSndWait')];
let sndScoreValue = 0;
async function runSound(waitUntilDone) {
  sndButtons.forEach(b => { b.disabled = true; });
  sndApple.classList.remove('gone', 'frozen');
  sndBadge.classList.remove('show');
  sndApple.style.top = SND_APPLE_Y[0] + 'px';
  sndNote.textContent = 'Sao đang rơi xuống nhân vật…';
  sndFeedback.textContent = 'Đang chạy kịch bản…';
  for (const y of SND_APPLE_Y) {
    await sleep(SND_STEP_MS);
    sndApple.style.top = y + 'px';
  }
  sndBadge.classList.add('show');
  if (waitUntilDone) {
    sndApple.classList.add('frozen');
    sndNote.textContent = '⏳ Kịch bản đứng chờ tiếng ting phát xong…';
    await sleep(SND_TING_MS);
  }
  sndApple.classList.add('gone');
  sndScoreValue++;
  sndScore.textContent = `⭐ Điểm: ${sndScoreValue}`;
  bumpEl(sndScore);
  sndNote.textContent = waitUntilDone ? 'Điểm cộng CHẬM vì phải đợi tiếng ting.' : 'Điểm cộng NGAY — tiếng ting vang lên song song.';
  sndFeedback.innerHTML = waitUntilDone
    ? '<span style="color:#b45309;">🐢 "phát âm thanh … đến hết" bắt kịch bản đứng chờ. Dùng cho nhạc nền hoặc tiếng thua thôi!</span>'
    : '<span style="color:#15803d;">🎉 "bắt đầu âm thanh" vừa phát tiếng vừa làm tiếp việc khác — hợp với tiếng ting ngắn!</span>';
  await sleep(600);
  sndBadge.classList.remove('show');
  sndButtons.forEach(b => { b.disabled = false; });
}
document.getElementById('btnSndStart').addEventListener('click', e => { e.stopPropagation(); runSound(false); });
document.getElementById('btnSndWait').addEventListener('click', e => { e.stopPropagation(); runSound(true); });
/* PHÒNG THÍ NGHIỆM THẮNG / THUA */
const END_WIN_SCORE = 10;
const END_START_LIVES = 3;
const END_BUG_TICK_MS = 70;
const END_BUG_REPEATS = 25;
const endScoreEl = document.getElementById('endScore');
const endLivesEl = document.getElementById('endLives');
const endIdle = document.getElementById('endIdle');
const endScreen = document.getElementById('endScreen');
const endLog = document.getElementById('endLog');
const endFeedback = document.getElementById('endFeedback');
const btnEndBug = document.getElementById('btnEndBug');
const endActionBtns = ['btnEndAdd1', 'btnEndAdd5', 'btnEndHit'].map(id => document.getElementById(id));
let endScore = 0, endLives = END_START_LIVES, endOver = false, endBug = false, endTicker = null;
function renderEndStats() {
  endScoreEl.textContent = endScore;
  endLivesEl.textContent = endLives;
}
function setEndButtons(disabled) {
  endActionBtns.forEach(b => { b.disabled = disabled; });
  btnEndBug.disabled = disabled;
}
function finishEnd(kind) {
  endOver = true;
  setEndButtons(true);
  endIdle.style.display = 'none';
  endScreen.className = `end-screen show ${kind}`;
  if (kind === 'win') {
    endScreen.textContent = '🏆 Chúc mừng! Em đã thắng!';
    endLog.textContent = '📢 phát tin Thang (1 lần) → ChucMung hiện → dừng lại [tất cả].';
    endFeedback.innerHTML = '<span style="color:#15803d;">🎉 Tin <code>Thang</code> chỉ phát 1 lần, game dừng hẳn.</span>';
    return;
  }
  endScreen.textContent = '💥 GAME OVER';
  if (!endBug) {
    endLog.textContent = '📢 phát tin Thua (1 lần) → GameOver hiện → tiếng thua 1 lần → dừng lại [tất cả].';
    endFeedback.innerHTML = '<span style="color:#15803d;">🎉 Có <code>dừng lại [kịch bản này]</code> nên tin Thua chỉ phát đúng 1 lần.</span>';
    return;
  }
  let sent = 0;
  endScreen.classList.add('shake');
  endTicker = setInterval(() => {
    sent++;
    endLog.textContent = `📢 phát tin Thua… lần thứ ${sent}! (tiếng thua kêu rè rè 🔁)`;
    if (sent >= END_BUG_REPEATS) {
      clearInterval(endTicker);
      endTicker = null;
      endFeedback.innerHTML = '<span style="color:#dc2626;">🐞 Vòng lặp <code>liên tục</code> phát tin Thua mỗi khung hình! Phải thêm <code>dừng lại [kịch bản này]</code>.</span>';
    }
  }, END_BUG_TICK_MS);
}
function endAddScore(amount) {
  if (endOver) return;
  endScore = Math.min(END_WIN_SCORE, endScore + amount);
  renderEndStats(); bumpEl(endScoreEl);
  endLog.textContent = '📮 Nhặt sao — chưa có tin nhắn nào.';
  if (endScore >= END_WIN_SCORE) finishEnd('win');
}
function endHit() {
  if (endOver) return;
  endLives--;
  renderEndStats(); bumpEl(endLivesEl);
  endLog.textContent = '📮 Chạm thiên thạch — chưa có tin nhắn nào.';
  if (endLives <= 0) finishEnd('lose');
}
function resetEnd() {
  if (endTicker) { clearInterval(endTicker); endTicker = null; }
  endScore = 0; endLives = END_START_LIVES; endOver = false; endBug = false;
  btnEndBug.classList.remove('on');
  setEndButtons(false);
  renderEndStats();
  endIdle.style.display = '';
  endScreen.className = 'end-screen';
  endLog.textContent = '📮 Chưa có tin nhắn nào được phát.';
  endFeedback.textContent = 'Thử thắng, thử thua. Rồi bật 🐞 và thua thêm lần nữa để xem điều gì xảy ra!';
}
document.getElementById('btnEndAdd1').addEventListener('click', e => { e.stopPropagation(); endAddScore(1); });
document.getElementById('btnEndAdd5').addEventListener('click', e => { e.stopPropagation(); endAddScore(5); });
document.getElementById('btnEndHit').addEventListener('click', e => { e.stopPropagation(); endHit(); });
btnEndBug.addEventListener('click', e => { e.stopPropagation(); endBug = !endBug; btnEndBug.classList.toggle('on', endBug); });
document.getElementById('btnEndReset').addEventListener('click', e => { e.stopPropagation(); resetEnd(); });
renderEndStats();
