/* KHỞI ĐỘNG — ĐIỀU KHIỂN TỪ XA */
const RM_COMMANDS = [
  { key: 'up', say: '⬆️ MŨI TÊN LÊN!', act: 'nhón chân cao', cls: 'up' },
  { key: 'down', say: '⬇️ MŨI TÊN XUỐNG!', act: 'ngồi thụp', cls: 'down' },
  { key: 'space', say: '␣ SPACE!', act: 'nhảy tại chỗ', cls: 'jump' },
  { key: 'click', say: '🖱️ CLICK!', act: 'xoay 1 vòng', cls: 'spin' }
];
const RM_ANIM_MS = 650;
const rmRobot = document.getElementById('rmRobot');
const rmAction = document.getElementById('rmAction');
const rmCommand = document.getElementById('rmCommand');
const rmFeedback = document.getElementById('rmFeedback');
const rmStreakEl = document.getElementById('rmStreak');
const btnRmNext = document.getElementById('btnRmNext');
const rmKeyBtns = document.querySelectorAll('#rmKeys .btn-key');
let rmCurrent = null, rmStreak = 0, rmAnswered = false;
function loadRemoteCommand() {
  rmAnswered = false;
  const pool = RM_COMMANDS.filter(c => c !== rmCurrent);
  rmCurrent = pickRandom(pool);
  rmCommand.textContent = rmCurrent.say;
  rmCommand.className = 'rm-command pop';
  rmFeedback.textContent = 'Người máy làm theo nút em bấm. Bấm đúng lệnh thì chuỗi tăng lên!';
  rmKeyBtns.forEach(b => { b.disabled = false; b.classList.remove('hit', 'miss'); });
  btnRmNext.style.display = 'none';
}
function handleRemoteKey(btn) {
  if (rmAnswered) return;
  rmAnswered = true;
  const pressed = RM_COMMANDS.find(c => c.key === btn.dataset.key);
  rmRobot.className = 'rm-robot';
  void rmRobot.offsetWidth;
  rmRobot.classList.add(pressed.cls);
  rmAction.textContent = `🤖 ${pressed.act}!`;
  rmAction.classList.add('show');
  setTimeout(() => rmAction.classList.remove('show'), RM_ANIM_MS * 2);
  rmKeyBtns.forEach(b => { b.disabled = true; });
  const correct = pressed === rmCurrent;
  btn.classList.add(correct ? 'hit' : 'miss');
  if (correct) {
    rmStreak++;
    rmCommand.classList.add('right');
    rmFeedback.innerHTML = '<span style="color:#15803d;">🎉 CHÍNH XÁC! Người máy làm đúng lệnh!</span>';
  } else {
    rmStreak = 0;
    rmCommand.classList.add('wrongc');
    rmKeyBtns.forEach(b => { if (b.dataset.key === rmCurrent.key) b.classList.add('hit'); });
    rmFeedback.innerHTML = `<span style="color:#dc2626;">💡 Chưa đúng! Lệnh là "${rmCurrent.say}" — người máy phải ${rmCurrent.act}.</span>`;
  }
  rmStreakEl.textContent = `🔥 Chuỗi đúng: ${rmStreak}`;
  bumpEl(rmStreakEl);
  btnRmNext.style.display = 'block';
}
rmKeyBtns.forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); handleRemoteKey(btn); }));
btnRmNext.addEventListener('click', e => { e.stopPropagation(); loadRemoteCommand(); });
loadRemoteCommand();
/* SÂN KHẤU MINI DÙNG CHUNG */
const MINI_X_MAX = 100, MINI_Y_MAX = 60, MOVE_STEP = 10;
const DIRS = {
  ArrowUp:    { dx: 0, dy: 1,  label: '⬆️ lên' },
  ArrowDown:  { dx: 0, dy: -1, label: '⬇️ xuống' },
  ArrowLeft:  { dx: -1, dy: 0, label: '⬅️ trái' },
  ArrowRight: { dx: 1, dy: 0,  label: '➡️ phải' }
};
function clampTo(v, max) { return Math.max(-max, Math.min(max, v)); }
function placeSprite(el, x, y) {
  el.style.left = ((x + MINI_X_MAX) / (2 * MINI_X_MAX) * 100) + '%';
  el.style.top = ((MINI_Y_MAX - y) / (2 * MINI_Y_MAX) * 100) + '%';
}
function shakeEl(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
/* PHÒNG THÍ NGHIỆM PHI THUYỀN */
const shipStage = document.getElementById('shipStage');
const shipSprite = document.getElementById('shipSprite');
const shipXY = document.getElementById('shipXY');
const shipTag = document.getElementById('shipTag');
const shipFeedback = document.getElementById('shipFeedback');
const btnShipLR = document.getElementById('btnShipLR');
const dpadBtns = document.querySelectorAll('#shipLab .dpad .btn-anim');
let shipX = 0, shipY = 0, shipHasLR = false;
function renderShip() {
  placeSprite(shipSprite, shipX, shipY);
  shipXY.textContent = `x: ${shipX} y: ${shipY}`;
}
function flashDpad(code) {
  dpadBtns.forEach(b => {
    if (b.dataset.key !== code) return;
    b.classList.add('flash');
    setTimeout(() => b.classList.remove('flash'), 180);
  });
}
function pressShipKey(code) {
  const dir = DIRS[code];
  flashDpad(code);
  if (dir.dx !== 0 && !shipHasLR) {
    shakeEl(shipSprite);
    shipFeedback.innerHTML = `<span style="color:#b45309;">⚠️ Chưa có khối <code>khi bấm phím [mũi tên ${dir.dx > 0 ? 'phải' : 'trái'}]</code> nên sprite đứng yên! Không có khối Events = không có phản ứng.</span>`;
    return;
  }
  const nx = clampTo(shipX + dir.dx * MOVE_STEP, MINI_X_MAX);
  const ny = clampTo(shipY + dir.dy * MOVE_STEP, MINI_Y_MAX);
  if (nx === shipX && ny === shipY) {
    shipFeedback.innerHTML = '<span style="color:#b45309;">🧱 Phi thuyền chạm mép Sân khấu rồi!</span>';
    return;
  }
  shipX = nx; shipY = ny;
  renderShip();
  const axis = dir.dx !== 0 ? 'x' : 'y';
  const sign = (dir.dx + dir.dy) > 0 ? MOVE_STEP : -MOVE_STEP;
  shipFeedback.innerHTML = `<span style="color:#15803d;">✅ Nhấn ${dir.label}: <code>thay đổi ${axis} một lượng ${sign}</code></span>`;
}
dpadBtns.forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); pressShipKey(btn.dataset.key); }));
shipStage.addEventListener('keydown', e => {
  if (!DIRS[e.code]) return;
  e.preventDefault();
  e.stopPropagation();
  pressShipKey(e.code);
});
shipStage.addEventListener('focus', () => {
  shipStage.classList.add('focused');
  shipTag.textContent = '🎯 Đã focus! Nhấn phím ↑ ↓' + (shipHasLR ? ' ← →' : '') + ' thử đi';
});
shipStage.addEventListener('blur', () => {
  shipStage.classList.remove('focused');
  shipTag.textContent = '😴 Chưa focus — click vào Sân khấu rồi nhấn phím';
});
document.getElementById('btnShipBoth').addEventListener('click', e => {
  e.stopPropagation();
  shakeEl(shipSprite);
  shipFeedback.innerHTML = '<span style="color:#7e22ce;">🤯 Cả hai chuỗi cùng chạy: <code>y + 10</code> rồi <code>y - 10</code> → cộng lại bằng 0, phi thuyền gần như <strong>đứng yên</strong>!</span>';
});
btnShipLR.addEventListener('click', e => {
  e.stopPropagation();
  shipHasLR = !shipHasLR;
  btnShipLR.textContent = shipHasLR ? '🗑️ Bỏ khối ← →' : '🧩 Thêm khối ← →';
  shipFeedback.textContent = shipHasLR ? 'Đã thêm 2 khối Events cho ← và →. Thử bay 4 hướng nào!' : 'Đã bỏ khối ← →. Phi thuyền chỉ còn lên/xuống.';
});
document.getElementById('btnShipReset').addEventListener('click', e => {
  e.stopPropagation();
  shipX = 0; shipY = 0; renderShip();
  shipFeedback.textContent = 'Phi thuyền đã về giữa Sân khấu (x: 0, y: 0).';
});
renderShip();
/* PHÒNG THÍ NGHIỆM — AI NGHE SỰ KIỆN NÀO? */
const EVT_BUBBLE_MS = 1000;
const EVT_ROW_MS = 1100;
const evtSprite = document.getElementById('evtSprite');
const evtBubble = document.getElementById('evtBubble');
const evtXY = document.getElementById('evtXY');
const evtFeedback = document.getElementById('evtFeedback');
const evtRowEls = { flag: null, space: null, click: null };
document.querySelectorAll('#evtRows .evt-row').forEach(row => { evtRowEls[row.dataset.evt] = row; });
let evtX = 0, evtY = 0, evtRunId = 0;
function renderEvt() { placeSprite(evtSprite, evtX, evtY); evtXY.textContent = `x: ${evtX} y: ${evtY}`; }
function lightRow(kind) {
  const run = ++evtRunId;
  Object.values(evtRowEls).forEach(r => r.classList.remove('ran'));
  void evtRowEls[kind].offsetWidth;
  evtRowEls[kind].classList.add('ran');
  setTimeout(() => { if (run === evtRunId) evtRowEls[kind].classList.remove('ran'); }, EVT_ROW_MS);
}
function triggerEvent(kind) {
  lightRow(kind);
  const note = ' Các chuỗi khác đứng yên — mỗi khối Events chỉ lắng nghe sự kiện của nó.';
  if (kind === 'flag') {
    evtX = 0; evtY = 0; renderEvt();
    evtFeedback.innerHTML = '🏳️ <strong>Bấm cờ xanh</strong> → chỉ chuỗi 1 chạy: sprite về giữa Sân khấu.' + note;
  } else if (kind === 'space') {
    evtY = clampTo(evtY + MOVE_STEP, MINI_Y_MAX); renderEvt();
    evtFeedback.innerHTML = '␣ <strong>Nhấn Space</strong> → chỉ chuỗi 2 chạy: sprite lên thêm 10. Mỗi lần nhấn lại chạy một lần!' + note;
  } else {
    evtBubble.classList.add('show');
    setTimeout(() => evtBubble.classList.remove('show'), EVT_BUBBLE_MS);
    evtFeedback.innerHTML = '🖱️ <strong>Click vào sprite</strong> → chỉ chuỗi 3 chạy: sprite nói "Chào bạn!" trong 1 giây.' + note;
  }
}
document.getElementById('btnEvtFlag').addEventListener('click', e => { e.stopPropagation(); triggerEvent('flag'); });
document.getElementById('btnEvtSpace').addEventListener('click', e => { e.stopPropagation(); triggerEvent('space'); });
evtSprite.addEventListener('click', e => { e.stopPropagation(); triggerEvent('click'); });
renderEvt();
/* ĐIỆP VIÊN ĐOÁN PHÍM */
const SPY_COVER_MS = 1100;
const spySprite = document.getElementById('spySprite');
const spyGhost = document.getElementById('spyGhost');
const spyCover = document.getElementById('spyCover');
const spyXY = document.getElementById('spyXY');
const spyTag = document.getElementById('spyTag');
const spyScore = document.getElementById('spyScore');
const spyFeedback = document.getElementById('spyFeedback');
const btnSpyRun = document.getElementById('btnSpyRun');
const spyGuessBtns = document.querySelectorAll('#spyGuess .btn-anim');
let spySecret = null, spyRounds = 0, spyHits = 0, spyRunId = 0;
function renderSpyScore() { spyScore.textContent = `Đúng ${spyHits} / ${spyRounds} lượt`; }
async function startSpyRound() {
  const runId = ++spyRunId;
  btnSpyRun.disabled = true;
  spyGuessBtns.forEach(b => { b.disabled = true; b.classList.remove('on'); });
  spyGhost.style.display = 'none';
  placeSprite(spySprite, 0, 0);
  spyXY.textContent = 'x: 0 y: 0';
  spyCover.classList.add('show');
  spySecret = pickRandom(Object.keys(DIRS));
  await sleep(SPY_COVER_MS);
  if (runId !== spyRunId) return;
  const dir = DIRS[spySecret];
  placeSprite(spyGhost, 0, 0);
  spyGhost.style.display = '';
  placeSprite(spySprite, dir.dx * MOVE_STEP, dir.dy * MOVE_STEP);
  spyXY.textContent = `x: ${dir.dx * MOVE_STEP} y: ${dir.dy * MOVE_STEP}`;
  spyCover.classList.remove('show');
  spyTag.textContent = '👀 Mở mắt! Phi thuyền đã di chuyển — bạn B bấm phím nào?';
  spyFeedback.textContent = 'So vị trí mới với bóng mờ (vị trí cũ) rồi chọn phím em đoán!';
  spyGuessBtns.forEach(b => { b.disabled = false; });
}
function guessSpy(btn) {
  spyRounds++;
  const correct = btn.dataset.key === spySecret;
  if (correct) spyHits++;
  spyGuessBtns.forEach(b => { b.disabled = true; });
  btn.classList.add('on');
  renderSpyScore();
  const dir = DIRS[spySecret];
  spyFeedback.innerHTML = correct
    ? `<span style="color:#15803d;">🎉 Đúng rồi! Bạn B đã bấm ${dir.label}.</span>`
    : `<span style="color:#dc2626;">💡 Chưa đúng! Bạn B bấm ${dir.label} — phi thuyền đi theo hướng đó.</span>`;
  spyTag.textContent = 'Bấm nút "Lượt mới" bên trên để chơi tiếp';
  btnSpyRun.disabled = false;
  btnSpyRun.textContent = '🙈 Lượt mới (máy bấm phím bí mật)';
}
btnSpyRun.addEventListener('click', e => { e.stopPropagation(); startSpyRound(); });
spyGuessBtns.forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); guessSpy(btn); }));
renderSpyScore();
placeSprite(spySprite, 0, 0);
