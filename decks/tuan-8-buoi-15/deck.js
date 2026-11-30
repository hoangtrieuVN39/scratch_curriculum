function setSwitch(btn, isOn) { btn.classList.toggle('on', isOn); }
/* KHỞI ĐỘNG — CỔNG GÁC NẾU–THÌ */
const GATE_ITEMS = {
  ca:  { emoji: '🐟', name: 'Cá',       water: true,  kind: 'sống dưới nước' },
  cho: { emoji: '🐶', name: 'Chó',      water: false, kind: 'sống trên cạn' },
  cua: { emoji: '🦀', name: 'Cua',      water: true,  kind: 'sống dưới nước' },
  ga:  { emoji: '🐔', name: 'Gà',       water: false, kind: 'sống trên cạn' },
  ghe: { emoji: '🪑', name: 'Cái ghế',  water: false, kind: 'không phải con vật' }
};
const GATE_DEFAULT_FEEDBACK = 'Luật: nếu con vật sống dưới nước thì ngồi xuống. Bấm thử Chó rồi bấm thử Cá nhé!';
const gateRule = document.getElementById('gateRule');
const gateItem = document.getElementById('gateItem');
const gateStudent = document.getElementById('gateStudent');
const gateAct = document.getElementById('gateAct');
const gateMemory = document.getElementById('gateMemory');
const gateFeedback = document.getElementById('gateFeedback');
const swGateElse = document.getElementById('swGateElse');
let gateScore = 0, gateHasElse = false;
function renderGateRule() {
  gateRule.classList.toggle('has-else', gateHasElse);
  gateRule.innerHTML = gateHasElse
    ? '<strong>nếu</strong> &lt;sống dưới nước&gt; <strong>thì</strong> 🧎 ngồi xuống<br><strong>nếu không</strong> 🧍 đứng lên'
    : '<strong>nếu</strong> &lt;sống dưới nước&gt; <strong>thì</strong> 🧎 ngồi xuống';
  setSwitch(swGateElse, gateHasElse);
}
function setGateAct(kind, text, student) {
  gateAct.className = 'gate-act ' + kind;
  gateAct.textContent = text;
  gateStudent.textContent = student;
}
function gateTry(item) {
  gateItem.textContent = item.emoji;
  gateItem.classList.remove('pop'); void gateItem.offsetWidth; gateItem.classList.add('pop');
  if (item.water) {
    gateScore++;
    gateMemory.textContent = `📦 Điểm lớp: ${gateScore}`;
    bumpEl(gateMemory);
    setGateAct('yes', '🧎 ngồi xuống', '🧎');
    gateFeedback.innerHTML = `<span style="color:#15803d;">✅ ${item.name} ${item.kind} → điều kiện ĐÚNG → nhánh “nếu” chạy: ngồi xuống, Điểm lớp +1.${gateScore === 1 ? ' 📦 Ai nhớ giúp con số này? Đó chính là BIẾN!' : ''}</span>`;
    return;
  }
  if (gateHasElse) {
    setGateAct('else', '🧍 đứng lên', '🧍');
    gateFeedback.innerHTML = `<span style="color:#0369a1;">🔀 ${item.name} ${item.kind} → điều kiện SAI → nhánh “nếu không” chạy: đứng lên. ${item.name === 'Cái ghế' ? 'Cái gì không khớp điều kiện cũng rơi vào đây!' : ''}</span>`;
  } else {
    setGateAct('no', '🤷 không làm gì', '🤷');
    gateFeedback.innerHTML = `<span style="color:#b45309;">🤐 ${item.name} ${item.kind} → điều kiện SAI, mà chưa có “nếu không” nên chẳng có gì xảy ra. Hãy bật công tắc rồi thử lại!</span>`;
  }
}
function resetGate() {
  gateScore = 0;
  gateMemory.textContent = '📦 Điểm lớp: 0';
  gateItem.textContent = '❓';
  setGateAct('', 'đang chờ…', '🧒');
  gateFeedback.textContent = GATE_DEFAULT_FEEDBACK;
}
document.querySelectorAll('[data-gate]').forEach(btn => {
  btn.addEventListener('click', e => { e.stopPropagation(); gateTry(GATE_ITEMS[btn.dataset.gate]); });
});
swGateElse.addEventListener('click', e => {
  e.stopPropagation();
  gateHasElse = !gateHasElse;
  renderGateRule();
  gateFeedback.textContent = gateHasElse
    ? 'Đã thêm “nếu không”! Bấm lại Chó, Gà, Cái ghế để xem họ làm gì.'
    : 'Đã bỏ “nếu không” — chỉ còn nhánh “nếu”. Bấm lại Chó để so sánh.';
});
document.getElementById('btnGateReset').addEventListener('click', e => { e.stopPropagation(); resetGate(); });
renderGateRule();
/* PHÒNG THÍ NGHIỆM NẾU / NẾU KHÔNG */
const IF_MOVE_MS = 520;
const IF_BUBBLE_MS = 1400;
const IF_FAR_LEFT = '8%';
const IF_NEAR_LEFT = '60%';
const IF_DEFAULT_FEEDBACK = 'Bấm “Xa sao” khi đang BẬT rồi TẮT công tắc — xem mèo còn nhắc nhở không?';
const ifCat = document.getElementById('ifCat');
const ifStar = document.getElementById('ifStar');
const ifBubble = document.getElementById('ifBubble');
const ifScoreEl = document.getElementById('ifScore');
const ifFeedback = document.getElementById('ifFeedback');
const swIfElse = document.getElementById('swIfElse');
let ifRunId = 0, ifScore = 0, ifHasElse = true;
async function runIf(isTouching) {
  ifRunId++;
  const runId = ifRunId;
  ifBubble.classList.remove('show', 'good');
  ifCat.style.left = isTouching ? IF_NEAR_LEFT : IF_FAR_LEFT;
  ifFeedback.textContent = 'Đang chạy kịch bản…';
  await sleep(IF_MOVE_MS);
  if (runId !== ifRunId) return;
  if (isTouching) {
    ifScore++;
    ifScoreEl.textContent = ifScore;
    bumpEl(ifScoreEl);
    ifStar.classList.remove('hit'); void ifStar.offsetWidth; ifStar.classList.add('hit');
    ifFeedback.innerHTML = '<span style="color:#15803d;">🎉 Mèo chạm sao → điều kiện ĐÚNG → chạy nhánh “nếu”: điểm +1. Nhánh “nếu không” được bỏ qua.</span>';
    return;
  }
  if (ifHasElse) {
    ifBubble.textContent = 'Chưa chạm sao!';
    ifBubble.classList.add('show');
    ifFeedback.innerHTML = '<span style="color:#0369a1;">🔀 Mèo chưa chạm sao → điều kiện SAI → chạy nhánh “nếu không”: mèo nhắc nhở.</span>';
    await sleep(IF_BUBBLE_MS);
    if (runId !== ifRunId) return;
    ifBubble.classList.remove('show');
  } else {
    ifFeedback.innerHTML = '<span style="color:#b45309;">🤐 Điều kiện SAI mà không có khối “nếu không” → chẳng có chuyện gì xảy ra. Muốn mèo nhắc nhở, phải thêm nhánh này!</span>';
  }
}
function resetIf() {
  ifRunId++;
  ifScore = 0;
  ifScoreEl.textContent = '0';
  ifCat.style.left = IF_FAR_LEFT;
  ifBubble.classList.remove('show', 'good');
  ifFeedback.textContent = IF_DEFAULT_FEEDBACK;
}
document.getElementById('btnIfNear').addEventListener('click', e => { e.stopPropagation(); runIf(true); });
document.getElementById('btnIfFar').addEventListener('click', e => { e.stopPropagation(); runIf(false); });
document.getElementById('btnIfReset').addEventListener('click', e => { e.stopPropagation(); resetIf(); });
swIfElse.addEventListener('click', e => {
  e.stopPropagation();
  ifHasElse = !ifHasElse;
  setSwitch(swIfElse, ifHasElse);
  ifFeedback.textContent = ifHasElse ? 'Đã gắn lại khối “nếu không”. Bấm “Xa sao” để thử.' : 'Đã gỡ khối “nếu không”. Bấm “Xa sao” để thử.';
});
/* PHÒNG THÍ NGHIỆM BIẾN */
const VAR_DEFAULT_FEEDBACK = 'Click vài lần, rồi bấm cờ xanh. Thử tắt từng công tắc và so sánh!';
const varShownEl = document.getElementById('varShown');
const varMemEl = document.getElementById('varMem');
const varMonitor = document.getElementById('varMonitor');
const varNote = document.getElementById('varNote');
const varFeedback = document.getElementById('varFeedback');
const swVarReset = document.getElementById('swVarReset');
const swVarMonitor = document.getElementById('swVarMonitor');
let varValue = 0, varHasReset = true, varShowMonitor = true;
function renderVar() {
  varShownEl.textContent = varValue;
  varMemEl.textContent = varValue;
  bumpEl(varMemEl);
  varMonitor.classList.toggle('hidden', !varShowMonitor);
  varNote.textContent = varShowMonitor ? 'Ô tick đang BẬT: số hiện trên Sân khấu' : 'Ô tick đang TẮT: Sân khấu không hiện số';
}
document.getElementById('btnVarClick').addEventListener('click', e => {
  e.stopPropagation();
  varValue++;
  renderVar();
  varFeedback.innerHTML = `<span style="color:#15803d;">🖱️ <code>thay đổi [điểm] một lượng 1</code> → hộp nhớ cộng thêm, giờ là <strong>${varValue}</strong>.</span>${varShowMonitor ? '' : ' 🙈 Sân khấu không hiện số nhưng biến vẫn nhớ!'}`;
});
document.getElementById('btnVarFlag').addEventListener('click', e => {
  e.stopPropagation();
  if (varHasReset) {
    varValue = 0;
    renderVar();
    varFeedback.innerHTML = '<span style="color:#15803d;">🏳️ <code>đặt [điểm] thành 0</code> → hộp nhớ về 0, ván mới sạch sẽ!</span>';
  } else if (varValue === 0) {
    varFeedback.innerHTML = '<span style="color:#b45309;">Điểm đang là 0 nên chưa thấy lỗi. Hãy click vài lần rồi bấm cờ xanh lại!</span>';
  } else {
    varFeedback.innerHTML = `<span style="color:#dc2626;">🧟 Không có khối “đặt điểm thành 0” nên điểm cũ (<strong>${varValue}</strong>) vẫn còn nguyên! Bật công tắc để sửa.</span>`;
  }
});
swVarReset.addEventListener('click', e => {
  e.stopPropagation();
  varHasReset = !varHasReset;
  setSwitch(swVarReset, varHasReset);
  varFeedback.textContent = varHasReset ? 'Đã có khối “đặt điểm thành 0”. Click vài lần rồi bấm cờ xanh!' : 'Đã gỡ khối “đặt điểm thành 0”. Click vài lần rồi bấm cờ xanh xem sao!';
});
swVarMonitor.addEventListener('click', e => {
  e.stopPropagation();
  varShowMonitor = !varShowMonitor;
  setSwitch(swVarMonitor, varShowMonitor);
  renderVar();
  varFeedback.textContent = varShowMonitor ? 'Đã tick hiện biến: số hiện ở góc Sân khấu.' : 'Đã bỏ tick: Sân khấu không hiện số, nhưng nhìn bảng “Scratch đang nhớ” — biến vẫn còn!';
});
renderVar();
/* PHÒNG THÍ NGHIỆM ĐẾM CLICK */
const CLK_THRESHOLD = 5;
const CLK_GAP_MS = 380;
const CLK_BATCH = 5;
const CLK_DEFAULT_FEEDBACK = 'Bấm “Click 5 lần liền” rồi quan sát câu mèo nói ở lần thứ 5 và lần thứ 6.';
const clkCountEl = document.getElementById('clkCount');
const clkBubble = document.getElementById('clkBubble');
const clkFeedback = document.getElementById('clkFeedback');
const clkButtons = [document.getElementById('btnClkOne'), document.getElementById('btnClkFive')];
let clkCount = 0, clkRunId = 0;
function setClkBusy(isBusy) { clkButtons.forEach(b => { b.disabled = isBusy; }); }
function clickCatOnce() {
  clkCount++;
  clkCountEl.textContent = clkCount;
  bumpEl(clkCountEl);
  const isBig = clkCount > CLK_THRESHOLD;
  clkBubble.textContent = isBig ? 'Em click giỏi quá!' : `Click thêm ${CLK_THRESHOLD - clkCount} lần nữa!`;
  clkBubble.classList.toggle('good', isBig);
  clkBubble.classList.remove('show'); void clkBubble.offsetWidth; clkBubble.classList.add('show');
  if (isBig) {
    clkFeedback.innerHTML = `<span style="color:#15803d;">🎉 ${clkCount} &gt; 5? ĐÚNG → chạy nhánh “nếu”: “Em click giỏi quá!”</span>`;
  } else if (clkCount === CLK_THRESHOLD) {
    clkFeedback.innerHTML = '<span style="color:#b45309;">😮 5 &gt; 5? SAI — 5 chỉ BẰNG 5, chưa LỚN HƠN! Vẫn nhánh “nếu không”: “Click thêm 0 lần nữa!” Cần click thêm 1 lần nữa.</span>';
  } else {
    clkFeedback.innerHTML = `<span style="color:#0369a1;">🔀 ${clkCount} &gt; 5? SAI → nhánh “nếu không”: còn thiếu ${CLK_THRESHOLD - clkCount} lần.</span>`;
  }
}
async function runClickBatch(times) {
  clkRunId++;
  const runId = clkRunId;
  setClkBusy(true);
  for (let i = 0; i < times; i++) {
    clickCatOnce();
    await sleep(CLK_GAP_MS);
    if (runId !== clkRunId) return;
  }
  setClkBusy(false);
}
function resetClk() {
  clkRunId++;
  clkCount = 0;
  clkCountEl.textContent = '0';
  clkBubble.classList.remove('show', 'good');
  setClkBusy(false);
  clkFeedback.innerHTML = '<span style="color:#475569;">🏳️ <code>đặt [số lần click] thành 0</code> → đếm lại từ đầu.</span>';
}
document.getElementById('btnClkOne').addEventListener('click', e => { e.stopPropagation(); clickCatOnce(); });
document.getElementById('btnClkFive').addEventListener('click', e => { e.stopPropagation(); runClickBatch(CLK_BATCH); });
document.getElementById('btnClkFlag').addEventListener('click', e => { e.stopPropagation(); resetClk(); });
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
