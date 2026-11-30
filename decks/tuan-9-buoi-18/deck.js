/* TIỆN ÍCH CHUNG */
const HOP_MS = 120;
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const okMsg = html => `<span style="color:#15803d;">${html}</span>`;
const badMsg = html => `<span style="color:#dc2626;">${html}</span>`;
const warnMsg = html => `<span style="color:#b45309;">${html}</span>`;
function restartAnim(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
function hopSprite(el) { el.classList.add('hop'); setTimeout(() => el.classList.remove('hop'), HOP_MS); }
/* Nói một câu trong ms mili-giây; trả về false nếu lần chạy đã bị thay thế */
async function sayFor(bubble, text, ms, isStale) {
  bubble.textContent = text;
  bubble.classList.add('show');
  await sleep(ms);
  if (isStale()) return false;
  bubble.classList.remove('show');
  return true;
}
/* LAB 1 — BIẾN SỐ: đặt / thay đổi / quên đặt lại */
const VAR_CLICKS = 3, VAR_CLICK_MS = 450, VAR_FLAG_MS = 500;
const varValueEl = document.getElementById('varValue');
const varMonitorEl = document.getElementById('varMonitor');
const varRoundEl = document.getElementById('varRound');
const varBubbleEl = document.getElementById('varBubble');
const varSpriteEl = document.getElementById('varSprite');
const varFeedbackEl = document.getElementById('varFeedback');
const varPlayBtns = ['btnVarGood', 'btnVarNoReset', 'btnVarSet'].map(id => document.getElementById(id));
let varRunId = 0, varScore = 0, varRound = 0;
function showVar(value) {
  varScore = value;
  varValueEl.textContent = value;
  restartAnim(varMonitorEl, 'flash');
}
function setVarBusy(isBusy) { varPlayBtns.forEach(b => { b.disabled = isBusy; }); }
function resetVarLab() {
  varRunId++;
  varRound = 0;
  varRoundEl.textContent = 'Ván 0';
  varBubbleEl.classList.remove('show');
  varValueEl.textContent = '0'; varScore = 0;
  varFeedbackEl.innerHTML = 'Mỗi nút = 1 ván: bấm cờ xanh rồi <strong>click mèo 3 lần</strong>. Thử nút ❌ hai lần liền nhé!';
  setVarBusy(false);
}
async function runVarLab(mode) {
  const runId = ++varRunId;
  const isStale = () => runId !== varRunId;
  setVarBusy(true);
  varRound++;
  varRoundEl.textContent = `Ván ${varRound}`;
  varBubbleEl.classList.remove('show');
  varFeedbackEl.textContent = 'Đang chạy: bấm cờ xanh… rồi click mèo 3 lần…';
  const before = varScore;
  await sleep(VAR_FLAG_MS);
  if (isStale()) return;
  if (mode !== 'noReset') showVar(0);               // đặt điểm thành 0
  for (let i = 0; i < VAR_CLICKS; i++) {
    await sleep(VAR_CLICK_MS);
    if (isStale()) return;
    hopSprite(varSpriteEl);
    showVar(mode === 'set' ? 1 : varScore + 1);     // đặt điểm thành 1  /  thay đổi điểm một lượng 1
  }
  varBubbleEl.textContent = `Điểm: ${varScore}`;
  varBubbleEl.classList.add('show');
  if (mode === 'good') {
    varFeedbackEl.innerHTML = okMsg('🎉 Ván nào cũng bắt đầu từ 0 nhờ <code>đặt điểm thành 0</code>. Click 3 lần → được đúng 3 điểm!');
  } else if (mode === 'set') {
    varFeedbackEl.innerHTML = badMsg('⚠️ Click 3 lần mà điểm chỉ là 1! <code>đặt</code> chỉ ghi đè giá trị mới. Muốn cộng thêm phải dùng <code>thay đổi</code>.');
  } else if (before === 0) {
    varFeedbackEl.innerHTML = warnMsg('😌 Ván đầu chưa thấy lỗi (0 → 3). Bấm nút ❌ thêm một lần nữa để xem bệnh nhé!');
  } else {
    varFeedbackEl.innerHTML = badMsg(`❌ Ván mới lẽ ra phải bắt đầu từ 0, nhưng điểm vẫn giữ ${before} của ván trước → cộng dồn thành ${varScore}! Thiếu <code>đặt điểm thành 0</code>.`);
  }
  setVarBusy(false);
}
document.getElementById('btnVarGood').addEventListener('click', e => { e.stopPropagation(); runVarLab('good'); });
document.getElementById('btnVarNoReset').addEventListener('click', e => { e.stopPropagation(); runVarLab('noReset'); });
document.getElementById('btnVarSet').addEventListener('click', e => { e.stopPropagation(); runVarLab('set'); });
document.getElementById('btnVarReset').addEventListener('click', e => { e.stopPropagation(); resetVarLab(); });
/* LAB 2 — TUNG ĐỒNG XU: lưu vào biến hay tung lại ở mỗi "nếu"? */
const COIN_SAY_MS = 800, COIN_IDLE_MS = 700;
const coinTagEl = document.getElementById('coinTag');
const coinCountEl = document.getElementById('coinCount');
const coinBubbleEl = document.getElementById('coinBubble');
const coinSpriteEl = document.getElementById('coinSprite');
const coinFeedbackEl = document.getElementById('coinFeedback');
const coinPlayBtns = ['btnCoinGood', 'btnCoinBad'].map(id => document.getElementById(id));
const COIN_HINT = 'Bấm nút ❌ <strong>nhiều lần</strong> và đếm xem có bao nhiêu lần bị lỗi!';
let coinRunId = 0, coinBadTotal = 0, coinBadWrong = 0;
function setCoinBusy(isBusy) { coinPlayBtns.forEach(b => { b.disabled = isBusy; }); }
function resetCoinLab() {
  coinRunId++;
  coinBadTotal = 0; coinBadWrong = 0;
  coinTagEl.textContent = 'chưa tung';
  coinCountEl.textContent = 'Cách sai: lỗi 0 / 0';
  coinBubbleEl.classList.remove('show');
  coinFeedbackEl.innerHTML = COIN_HINT;
  setCoinBusy(false);
}
async function runCoinGood() {
  const runId = ++coinRunId;
  const isStale = () => runId !== coinRunId;
  setCoinBusy(true);
  coinBubbleEl.classList.remove('show');
  const coin = randInt(1, 2);                       // đặt đồng xu thành (lấy số ngẫu nhiên 1–2): chỉ 1 lần
  coinTagEl.textContent = `đồng xu = ${coin}`;
  hopSprite(coinSpriteEl);
  coinFeedbackEl.textContent = 'Đang chạy: đặt đồng xu → nếu đồng xu = 1 … nếu không thì …';
  if (!(await sayFor(coinBubbleEl, coin === 1 ? 'Ngửa!' : 'Sấp!', COIN_SAY_MS, isStale))) return;
  coinFeedbackEl.innerHTML = okMsg('🎉 Lần nào cũng chỉ nói <strong>đúng một</strong> mặt, vì chỉ tung <strong>một lần</strong> rồi cất vào biến.');
  setCoinBusy(false);
}
async function runCoinBad() {
  const runId = ++coinRunId;
  const isStale = () => runId !== coinRunId;
  setCoinBusy(true);
  coinBubbleEl.classList.remove('show');
  coinFeedbackEl.textContent = 'Đang chạy: nếu <tung = 1> … rồi nếu <tung = 2> …';
  const first = randInt(1, 2);                      // "nếu <lấy số ngẫu nhiên = 1>" tung lần 1
  coinTagEl.textContent = `tung lần 1 = ${first}`;
  hopSprite(coinSpriteEl);
  let spoken = 0;
  if (first === 1) {
    spoken++;
    if (!(await sayFor(coinBubbleEl, 'Ngửa!', COIN_SAY_MS, isStale))) return;
  } else {
    await sleep(COIN_IDLE_MS);
    if (isStale()) return;
  }
  const second = randInt(1, 2);                     // "nếu <lấy số ngẫu nhiên = 2>" tung lại lần 2
  coinTagEl.textContent = `tung 1 = ${first} · tung 2 = ${second}`;
  hopSprite(coinSpriteEl);
  if (second === 2) {
    spoken++;
    if (!(await sayFor(coinBubbleEl, 'Sấp!', COIN_SAY_MS, isStale))) return;
  } else {
    await sleep(COIN_IDLE_MS);
    if (isStale()) return;
  }
  coinBadTotal++;
  if (spoken !== 1) coinBadWrong++;
  coinCountEl.textContent = `Cách sai: lỗi ${coinBadWrong} / ${coinBadTotal}`;
  if (spoken === 2) {
    coinFeedbackEl.innerHTML = badMsg('❌ Nói cả "Ngửa!" lẫn "Sấp!"! Mỗi khối <code>nếu</code> tung đồng xu <strong>MỚI</strong>, nên cả hai có thể cùng đúng.');
  } else if (spoken === 0) {
    coinFeedbackEl.innerHTML = badMsg('❌ Im lặng, chẳng nói gì! Hai lần tung đều ra số "sai chỗ". Một đồng xu mà bị tung tới hai lần.');
  } else {
    coinFeedbackEl.innerHTML = warnMsg('😅 Lần này tình cờ ổn, nhưng cách này vẫn sai. Bấm thêm vài lần sẽ thấy lỗi xuất hiện!');
  }
  setCoinBusy(false);
}
document.getElementById('btnCoinGood').addEventListener('click', e => { e.stopPropagation(); runCoinGood(); });
document.getElementById('btnCoinBad').addEventListener('click', e => { e.stopPropagation(); runCoinBad(); });
document.getElementById('btnCoinReset').addEventListener('click', e => { e.stopPropagation(); resetCoinLab(); });
/* LAB 3 — ĐẾM NGƯỢC: có đợi / quên đợi / giảm 3 mỗi lần */
const CLOCK_START = 10, CLOCK_TICK_MS = 250, CLOCK_FRAME_MS = 33, CLOCK_BAD_STEP = 3, CLOCK_RUNAWAY_TICKS = 6;
const clockValueEl = document.getElementById('clockValue');
const clockMonitorEl = document.getElementById('clockMonitor');
const clockCountEl = document.getElementById('clockCount');
const clockBubbleEl = document.getElementById('clockBubble');
const clockSpriteEl = document.getElementById('clockSprite');
const clockFeedbackEl = document.getElementById('clockFeedback');
let clockRunId = 0;
function showClock(value) {
  clockValueEl.textContent = value;
  restartAnim(clockMonitorEl, 'flash');
}
async function runClock(mode) {
  const runId = ++clockRunId;
  const isStale = () => runId !== clockRunId;
  let time = CLOCK_START;
  showClock(time);
  clockBubbleEl.classList.remove('show');
  const step = mode === 'skip' ? CLOCK_BAD_STEP : 1;
  const tickMs = mode === 'fast' ? CLOCK_FRAME_MS : CLOCK_TICK_MS;
  clockCountEl.textContent = mode === 'fast' ? '⚡ 1 khung hình / lần' : '⏩ tua nhanh ×4';
  clockFeedbackEl.textContent = 'Đang chạy: lặp lại cho đến khi <thời gian = 0>…';
  let ticks = 0;
  while (time !== 0) {
    await sleep(tickMs);
    if (isStale()) return;
    time -= step; ticks++;
    showClock(time);
    if (mode === 'skip' && ticks >= CLOCK_RUNAWAY_TICKS) {
      clockBubbleEl.textContent = '♾️ vẫn chạy mãi…';
      clockBubbleEl.classList.add('show');
      clockFeedbackEl.innerHTML = badMsg('❌ 10 → 7 → 4 → 1 → -2: nhảy <strong>qua mất</strong> số 0 nên điều kiện <code>thời gian = 0</code> không bao giờ đúng, vòng lặp chạy mãi! Giảm 3 thì đổi thành <code>thời gian &lt; 1</code>.');
      return;
    }
  }
  hopSprite(clockSpriteEl);
  clockBubbleEl.textContent = '⏰ Hết giờ!';
  clockBubbleEl.classList.add('show');
  clockFeedbackEl.innerHTML = mode === 'fast'
    ? badMsg('⚡ Đếm 10 → 0 chỉ trong khoảng 1/3 giây, mắt không kịp nhìn! Thiếu <code>đợi (1) giây</code> trong vòng lặp.')
    : okMsg('🎉 Mỗi vòng đợi 1 giây rồi giảm 1, về 0 thì báo "Hết giờ!". (Slide đang tua nhanh ×4 cho đỡ chờ.)');
}
document.getElementById('btnClockGood').addEventListener('click', e => { e.stopPropagation(); runClock('good'); });
document.getElementById('btnClockFast').addEventListener('click', e => { e.stopPropagation(); runClock('fast'); });
document.getElementById('btnClockSkip').addEventListener('click', e => { e.stopPropagation(); runClock('skip'); });
/* CHECKLIST RÀ SOÁT */
const finalItems = document.querySelectorAll('#finalChecklist li');
const checkFill = document.getElementById('checkFill');
const checkStatus = document.getElementById('checkStatus');
function renderChecklist() {
  const done = document.querySelectorAll('#finalChecklist li.checked').length;
  checkFill.style.width = (done / finalItems.length) * 100 + '%';
  checkStatus.textContent = done === finalItems.length ? '🎉 Tuyệt vời! Gian hàng của em đã sẵn sàng!' : `${done} / ${finalItems.length} mục hoàn thành`;
}
finalItems.forEach(li => {
  li.addEventListener('click', e => { e.stopPropagation(); li.classList.toggle('checked'); renderChecklist(); });
});
renderChecklist();
