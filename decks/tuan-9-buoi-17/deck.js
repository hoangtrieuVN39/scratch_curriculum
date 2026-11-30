function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
/* KHỞI ĐỘNG — ĐOÁN SỐ BÍ MẬT */
const SECRET_MIN = 1;
const SECRET_MAX = 6;
const secBox = document.getElementById('secBox');
const secHint = document.getElementById('secHint');
const secTries = document.getElementById('secTries');
const secFeedback = document.getElementById('secFeedback');
const secPad = document.getElementById('secPad');
let secSecret = 0, secCount = 0, secDone = false, secGames = 0;
secPad.innerHTML = Array.from({ length: SECRET_MAX - SECRET_MIN + 1 }, (_, i) =>
  `<button class="sec-num" data-n="${SECRET_MIN + i}">${SECRET_MIN + i}<small></small></button>`).join('');
const secNums = Array.from(secPad.querySelectorAll('.sec-num'));
function newSecret() {
  secSecret = randInt(SECRET_MIN, SECRET_MAX);
  secCount = 0; secDone = false;
  secBox.className = 'sec-box';
  secBox.textContent = '❓';
  secHint.textContent = `Máy vừa bốc một số từ ${SECRET_MIN} đến ${SECRET_MAX}. Cả lớp đoán nhé!`;
  secTries.textContent = 'Lượt đoán: 0';
  secNums.forEach(b => { b.disabled = false; b.className = 'sec-num'; b.querySelector('small').textContent = ''; });
  secFeedback.textContent = secGames === 0
    ? 'Cả lớp hô số, thầy/cô bấm số đó. Máy chỉ trả lời "Lớn hơn!" hoặc "Nhỏ hơn!".'
    : '🎲 Ván mới — máy vừa bốc một số khác! Máy tính làm được vậy nhờ khối "chọn ngẫu nhiên".';
  secGames++;
}
function guessSecret(btn) {
  if (secDone) return;
  const n = Number(btn.dataset.n);
  secCount++;
  secTries.textContent = `Lượt đoán: ${secCount}`;
  if (n === secSecret) {
    secDone = true;
    secBox.className = 'sec-box win';
    secBox.textContent = secSecret;
    btn.classList.add('hit');
    secNums.forEach(b => { b.disabled = true; });
    secHint.textContent = `🎉 Trúng rồi! Số bí mật là ${secSecret}.`;
    secFeedback.innerHTML = `<span style="color:#15803d;">Đoán trúng sau ${secCount} lượt. Bấm "Số bí mật mới" — máy sẽ bốc một số khác!</span>`;
    return;
  }
  const isBigger = secSecret > n;
  btn.classList.add(isBigger ? 'low' : 'high');
  btn.querySelector('small').textContent = isBigger ? '⬆️ lớn hơn' : '⬇️ nhỏ hơn';
  btn.disabled = true;
  secBox.className = 'sec-box';
  void secBox.offsetWidth;
  secBox.classList.add('miss');
  secHint.textContent = isBigger ? `⬆️ Số bí mật LỚN HƠN ${n}` : `⬇️ Số bí mật NHỎ HƠN ${n}`;
}
secNums.forEach(b => b.addEventListener('click', e => { e.stopPropagation(); guessSecret(b); }));
document.getElementById('btnSecNew').addEventListener('click', e => { e.stopPropagation(); newSecret(); });
newSecret();
/* PHÒNG THÍ NGHIỆM NGẪU NHIÊN (xúc xắc + vị trí) */
const DICE_MIN = 1;
const DICE_MAX = 6;
const DICE_FIXED = 4;
const DICE_TICK_MS = 70;
const DICE_TICKS = 7;
const DICE_HIST_MAX = 10;
const STAGE_W = 480, STAGE_H = 360;
const STAGE_X_MAX = 200, STAGE_Y_MAX = 150;
const diceFace = document.getElementById('diceFace');
const diceCat = document.getElementById('diceCat');
const diceCoord = document.getElementById('diceCoord');
const diceHist = document.getElementById('diceHist');
const diceFeedback = document.getElementById('diceFeedback');
const DICE_HINT = 'Bấm tung nhiều lần ở cả hai nút xúc xắc rồi so sánh dãy số bên dưới!';
let diceRunId = 0, diceHistory = [];
function renderDiceHist() {
  diceHist.innerHTML = diceHistory.length
    ? diceHistory.map(r => `<span class="dice-chip${r.isFixed ? ' fixed' : ''}">${r.value}</span>`).join('')
    : '<span class="dice-empty">Chưa tung lần nào</span>';
}
function placeCat(x, y) {
  diceCat.style.left = ((x + STAGE_W / 2) / STAGE_W) * 100 + '%';
  diceCat.style.top = ((STAGE_H / 2 - y) / STAGE_H) * 100 + '%';
  diceCoord.textContent = `x: ${x} y: ${y}`;
}
async function rollDice(isRandom) {
  const runId = ++diceRunId;
  diceFace.classList.remove('bump');
  if (isRandom) {
    diceFace.classList.add('rolling');
    for (let i = 0; i < DICE_TICKS; i++) {
      diceFace.textContent = randInt(DICE_MIN, DICE_MAX);
      await sleep(DICE_TICK_MS);
      if (runId !== diceRunId) return;
    }
    diceFace.classList.remove('rolling');
  }
  const value = isRandom ? randInt(DICE_MIN, DICE_MAX) : DICE_FIXED;
  diceFace.textContent = value;
  bumpEl(diceFace);
  diceHistory = [...diceHistory, { value, isFixed: !isRandom }].slice(-DICE_HIST_MAX);
  renderDiceHist();
  if (!isRandom) {
    diceFeedback.innerHTML = `<span style="color:#dc2626;">🔒 Lại ra ${DICE_FIXED}! Số gõ tay luôn giống nhau nên xúc xắc này chán lắm. Hãy dùng "chọn ngẫu nhiên".</span>`;
    return;
  }
  const randomRolls = diceHistory.filter(r => !r.isFixed);
  const distinct = new Set(randomRolls.map(r => r.value)).size;
  diceFeedback.innerHTML = randomRolls.length >= 3
    ? `<span style="color:#15803d;">🎉 Ra ${value}! Mới tung ${randomRolls.length} lần mà đã có ${distinct} số khác nhau — đó là "ngẫu nhiên".</span>`
    : `🎲 Ra ${value}. Bấm tiếp xem lần sau có khác không?`;
}
function moveCatRandom() {
  const x = randInt(-STAGE_X_MAX, STAGE_X_MAX);
  const y = randInt(-STAGE_Y_MAX, STAGE_Y_MAX);
  placeCat(x, y);
  diceFeedback.innerHTML = `<span style="color:#15803d;">📍 Mèo đi tới điểm x: ${x} y: ${y}. Bấm lại — mỗi lần một chỗ khác!</span>`;
}
function resetDice() {
  diceRunId++;
  diceHistory = [];
  diceFace.classList.remove('rolling', 'bump');
  diceFace.textContent = '?';
  placeCat(0, 0);
  renderDiceHist();
  diceFeedback.textContent = DICE_HINT;
}
document.getElementById('btnDiceRandom').addEventListener('click', e => { e.stopPropagation(); rollDice(true); });
document.getElementById('btnDiceFixed').addEventListener('click', e => { e.stopPropagation(); rollDice(false); });
document.getElementById('btnDiceMove').addEventListener('click', e => { e.stopPropagation(); moveCatRandom(); });
document.getElementById('btnDiceReset').addEventListener('click', e => { e.stopPropagation(); resetDice(); });
resetDice();
/* PHÒNG THÍ NGHIỆM ĐẶT & THAY ĐỔI */
const VAR_START = 5;
const VAR_LOG_MAX = 4;
const varVal = document.getElementById('varVal');
const varLogEl = document.getElementById('varLog');
const varFeedback = document.getElementById('varFeedback');
const VAR_HINT = 'Điểm đang là 5. Bấm từng khối và xem số trên Sân khấu thay đổi ra sao!';
let varValue = VAR_START, varLog = [];
function renderVar() {
  varVal.textContent = varValue;
  varLogEl.innerHTML = varLog.map(l => `<div class="${l.kind}">${l.text}</div>`).join('');
}
function applyVar(kind, amount) {
  const before = varValue;
  varValue = kind === 'change' ? before + amount : amount;
  const label = kind === 'change' ? `thay đổi một lượng ${amount}` : `đặt thành ${amount}`;
  varLog = [...varLog, { kind, text: `${before} ➜ ${varValue}  (${label})` }].slice(-VAR_LOG_MAX);
  renderVar();
  bumpEl(varVal);
  varFeedback.innerHTML = kind === 'change'
    ? `<span style="color:#c2410c;">➕ "thay đổi" cộng thêm vào số cũ: ${before} + ${amount} = ${varValue}.</span>`
    : `<span style="color:#7e22ce;">📌 "đặt" ghi đè: điểm thành ${varValue}, số cũ ${before} biến mất — dù trước đó là bao nhiêu!</span>`;
}
function resetVar() {
  varValue = VAR_START; varLog = [];
  renderVar();
  varFeedback.textContent = VAR_HINT;
}
document.getElementById('btnVarChange').addEventListener('click', e => { e.stopPropagation(); applyVar('change', 1); });
document.getElementById('btnVarSet1').addEventListener('click', e => { e.stopPropagation(); applyVar('set', 1); });
document.getElementById('btnVarSet0').addEventListener('click', e => { e.stopPropagation(); applyVar('set', 0); });
document.getElementById('btnVarReset').addEventListener('click', e => { e.stopPropagation(); resetVar(); });
resetVar();
/* PHÒNG THÍ NGHIỆM HAI BIẾN */
const TWO_START_TIME = 10;
const TWO_TICK_MS = 500;
const twoPointsEl = document.getElementById('twoPoints');
const twoTimeEl = document.getElementById('twoTime');
const twoSay = document.getElementById('twoSay');
const twoFeedback = document.getElementById('twoFeedback');
const btnTwoCat = document.getElementById('btnTwoCat');
const btnTwoBug = document.getElementById('btnTwoBug');
const TWO_HINT = 'Bấm cờ xanh rồi click thật nhanh vào mèo! Sau đó bật 🐞 và bấm cờ xanh lại.';
let twoPoints = 0, twoTime = 0, twoBug = false, twoRunId = 0, twoState = 'idle';
function renderTwo() {
  twoPointsEl.textContent = twoPoints;
  twoTimeEl.textContent = twoTime;
}
async function twoFlag() {
  const runId = ++twoRunId;
  twoSay.classList.remove('show');
  if (!twoBug) { twoPoints = 0; twoTime = TWO_START_TIME; }
  const startedAtZero = twoTime === 0;
  twoState = 'running';
  renderTwo();
  bumpEl(twoTimeEl);
  twoFeedback.innerHTML = twoBug && !startedAtZero
    ? '<span style="color:#b45309;">🐞 Quên khối đặt: điểm và thời gian giữ nguyên số cũ rồi đếm tiếp.</span>'
    : '🏳️ Cờ xanh: <code>đặt điểm = 0</code>, <code>đặt thời gian</code>, rồi đếm ngược. Click mèo thật nhanh!';
  while (twoTime !== 0) {
    await sleep(TWO_TICK_MS);
    if (runId !== twoRunId) return;
    twoTime--;
    renderTwo();
  }
  twoState = 'over';
  twoSay.textContent = `Hết giờ! Điểm: ${twoPoints}`;
  twoSay.classList.add('show');
  twoFeedback.innerHTML = startedAtZero
    ? '<span style="color:#dc2626;">🐞 Không có khối đặt thời gian nên thời gian vẫn là 0 của ván trước. Điều kiện <code>thời gian = 0</code> đúng ngay: hết giờ liền! Điểm cũ cũng còn nguyên.</span>'
    : `<span style="color:#15803d;">⏰ Hết giờ! Điểm cuối: ${twoPoints}. Bấm cờ xanh lần nữa: điểm và thời gian được đặt lại từ đầu.</span>`;
}
function twoCatClick() {
  twoPoints++;
  renderTwo();
  bumpEl(twoPointsEl);
  btnTwoCat.classList.remove('pop');
  void btnTwoCat.offsetWidth;
  btnTwoCat.classList.add('pop');
  if (twoState === 'over') {
    twoFeedback.innerHTML = '<span style="color:#b45309;">ℹ️ Hết giờ rồi mà bấm mèo vẫn cộng điểm, vì khối <code>Khi bấm vào nhân vật này</code> vẫn chạy. Muốn chặn: thêm <code>nếu &lt;thời gian &gt; 0&gt;</code>.</span>';
  }
}
function resetTwo() {
  twoRunId++;
  twoPoints = 0; twoTime = 0; twoState = 'idle';
  twoSay.classList.remove('show');
  renderTwo();
  twoFeedback.textContent = TWO_HINT;
}
document.getElementById('btnTwoFlag').addEventListener('click', e => { e.stopPropagation(); twoFlag(); });
btnTwoCat.addEventListener('click', e => { e.stopPropagation(); twoCatClick(); });
btnTwoBug.addEventListener('click', e => { e.stopPropagation(); twoBug = !twoBug; btnTwoBug.classList.toggle('on', twoBug); });
document.getElementById('btnTwoReset').addEventListener('click', e => { e.stopPropagation(); resetTwo(); });
renderTwo();
/* MÁY GỢI Ý Ý TƯỞNG TH1 */
const thReels = [
  ['🐱 Mèo may mắn', '🤖 Rô-bốt xúc xắc', '🧙 Phù thủy bói số', '🐲 Rồng nhỏ', '🐶 Cún thần tốc'],
  ['"Em tung được: …"', '"Wow! Ra số … luôn!"', '"Số may mắn là …"', '"Xúc xắc bảo: …"', '"Bùm! … nè!"'],
  ['Tung 5 lần liên tiếp', 'Nếu ra 6 thì nói "Siêu may mắn!"', 'Đổi xúc xắc thành 1 đến 10', 'Thêm biến "số lần tung"', 'Thêm phím Enter để tung']
];
const TH_SPIN_MS = 900, TH_STAGGER_MS = 350, TH_TICK_MS = 80;
const btnThSpin = document.getElementById('btnThSpin');
const thBanner = document.getElementById('thBanner');
const thReelEls = [0, 1, 2].map(i => document.getElementById('thReel' + i));
function spinReel(reelIdx, stopAfterMs) {
  const el = thReelEls[reelIdx];
  const valEl = el.querySelector('.story-reel-val');
  el.classList.remove('landed');
  el.classList.add('spinning');
  const ticker = setInterval(() => { valEl.textContent = pickRandom(thReels[reelIdx]); }, TH_TICK_MS);
  return new Promise(resolve => setTimeout(() => {
    clearInterval(ticker);
    const finalVal = pickRandom(thReels[reelIdx]);
    valEl.textContent = finalVal;
    el.classList.remove('spinning');
    el.classList.add('landed');
    resolve(finalVal);
  }, stopAfterMs));
}
btnThSpin.addEventListener('click', async e => {
  e.stopPropagation();
  btnThSpin.disabled = true;
  const [hero, line, extra] = await Promise.all(thReelEls.map((_, i) => spinReel(i, TH_SPIN_MS + i * TH_STAGGER_MS)));
  thBanner.innerHTML = `<strong>Nhân vật:</strong> ${hero}.<br><strong>Lời nói:</strong> ${line}.<br><strong>Thử thách thêm:</strong> ${extra}.`;
  btnThSpin.disabled = false;
});
/* CHECKLIST RÀ SOÁT */
const finalItems = document.querySelectorAll('#finalChecklist li');
const checkFill = document.getElementById('checkFill');
const checkStatus = document.getElementById('checkStatus');
function renderChecklist() {
  const done = document.querySelectorAll('#finalChecklist li.checked').length;
  checkFill.style.width = (done / finalItems.length) * 100 + '%';
  checkStatus.textContent = done === finalItems.length ? '🎉 Tuyệt vời! Game của em đã sẵn sàng!' : `${done} / ${finalItems.length} mục hoàn thành`;
}
finalItems.forEach(li => {
  li.addEventListener('click', e => { e.stopPropagation(); li.classList.toggle('checked'); renderChecklist(); });
});
renderChecklist();
