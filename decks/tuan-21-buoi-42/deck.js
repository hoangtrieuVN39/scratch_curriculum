/* ===== Hằng số & tiện ích dùng chung ===== */
const LAB_FRAME_MS = 33;          // 1 "khung hình" mô phỏng (Scratch thật ~33ms)
const ok = t => `<span style="color:#15803d;">${t}</span>`;
const bad = t => `<span style="color:#dc2626;">${t}</span>`;
function markActive(buttons, activeBtn) { buttons.forEach(b => b.classList.toggle('active', b === activeBtn)); }
/* ===== LAB 1 (Slide 3): MÁY SO SÁNH ===== */
const CMP_MIN = 0, CMP_MAX = 15, CMP_START = 8, CMP_GOAL = 10;
const CMP_RULES = [
  { op: '&gt;', num: 10, test: v => v > 10 },
  { op: '&gt;', num: 9, test: v => v > 9 },
  { op: '=', num: 10, test: v => v === 10 }
];
const cmpNum = document.getElementById('cmpNum');
const cmpRows = document.getElementById('cmpRows');
const cmpGoal = document.getElementById('cmpGoal');
const cmpFeedback = document.getElementById('cmpFeedback');
let cmpValue = CMP_START;
function renderCmp() {
  const shouldLevel = cmpValue >= CMP_GOAL;
  cmpNum.textContent = String(cmpValue);
  cmpGoal.innerHTML = `Luật: "Từ ${CMP_GOAL} điểm trở lên thì lên cấp" → điểm ${cmpValue}: <b>${shouldLevel ? 'ĐƯỢC lên cấp' : 'CHƯA lên cấp'}</b>`;
  cmpRows.innerHTML = CMP_RULES.map(r => {
    const result = r.test(cmpValue);
    const rowClass = result === shouldLevel ? 'match' : 'miss';
    return `<div class="cmp-row ${rowClass}"><span class="block operator">&lt;<span class="block-arg">điểm</span> ${r.op} <span class="block-arg">${r.num}</span>&gt;</span><span class="cmp-val ${result ? 't' : 'f'}">${result ? 'ĐÚNG' : 'SAI'}</span></div>`;
  }).join('');
  const wrong = CMP_RULES.filter(r => r.test(cmpValue) !== shouldLevel);
  if (wrong.length === 0) {
    cmpFeedback.innerHTML = ok(`Với điểm ${cmpValue}, cả 3 khối đều khớp luật. Thử điểm <b>10</b> và <b>11</b> xem!`);
    return;
  }
  const names = wrong.map(r => `<code>điểm ${r.op} ${r.num}</code>`).join(' và ');
  cmpFeedback.innerHTML = bad(`⚠️ Với điểm ${cmpValue}: ${names} cho kết quả <b>sai luật</b>. Chỉ <code>điểm &gt; 9</code> luôn khớp "từ 10 trở lên"!`);
}
function stepCmp(delta) {
  cmpValue = Math.min(CMP_MAX, Math.max(CMP_MIN, cmpValue + delta));
  renderCmp();
}
document.getElementById('btnCmpDown').addEventListener('click', e => { e.stopPropagation(); stepCmp(-1); });
document.getElementById('btnCmpUp').addEventListener('click', e => { e.stopPropagation(); stepCmp(1); });
renderCmp();
cmpFeedback.textContent = 'Bấm − / + để đổi điểm. Khối nào luôn khớp với luật?';
/* ===== LAB 2 (Slide 4): CỔNG SOÁT VÉ ===== */
const GATE_MARK = 120, GATE_WALK_MS = 550, GATE_SPRITE_REM_PER_CM = 2.8 / 150;
const GATE_POS = { start: 22, gate: 46, ride: 74 };
const gateKid = document.getElementById('gateKid');
const gateKidLabel = document.getElementById('gateKidLabel');
const gateBar = document.getElementById('gateBar');
const gateBubble = document.getElementById('gateBubble');
const gateCode = document.getElementById('gateCode');
const gateFeedback = document.getElementById('gateFeedback');
const btnGateBug = document.getElementById('btnGateBug');
const gateKidBtns = [...document.querySelectorAll('#labGate [data-height]')];
let gateBug = false, gateRunId = 0;
const gateLimit = () => (gateBug ? GATE_MARK : GATE_MARK - 1);
function renderGateCode() {
  gateCode.innerHTML = `<span class="block control">nếu &lt;<span class="block-arg">trả lời</span> &gt; <span class="block-arg">${gateLimit()}</span>&gt; thì</span>`;
}
function showBubble(text, cls) {
  gateBubble.textContent = text;
  gateBubble.className = `gate-bubble show ${cls}`;
}
function resetGateStage() {
  gateRunId++;
  gateBar.textContent = '🚧';
  gateBubble.className = 'gate-bubble';
  gateKid.style.left = GATE_POS.start + '%';
}
async function runGate(btn) {
  resetGateStage();
  const runId = gateRunId;
  const height = Number(btn.dataset.height);
  const emoji = btn.textContent.trim().split(' ')[0];
  gateKid.firstChild.textContent = emoji;
  gateKid.style.fontSize = (height * GATE_SPRITE_REM_PER_CM) + 'rem';
  gateKidLabel.textContent = `${height} cm`;
  markActive(gateKidBtns, btn);
  await sleep(80);
  gateKid.style.left = GATE_POS.gate + '%';
  await sleep(GATE_WALK_MS);
  if (runId !== gateRunId) return;
  const passed = height > gateLimit();
  const shouldPass = height >= GATE_MARK;
  if (passed) {
    gateBar.textContent = '✅';
    showBubble('Mời lên tàu lượn! 🎢', 'ok');
    gateKid.style.left = GATE_POS.ride + '%';
  } else {
    showBubble('Chờ cao thêm chút nữa nhé!', 'no');
  }
  const check = `<code>${height} &gt; ${gateLimit()}</code> là <b>${passed ? 'đúng' : 'sai'}</b>`;
  if (passed === shouldPass) {
    gateFeedback.innerHTML = ok(`✅ ${check} → ${passed ? 'được lên tàu' : 'phải chờ'}, đúng với luật "từ ${GATE_MARK} cm trở lên".`);
  } else {
    gateFeedback.innerHTML = bad(`🐞 ${check} nên bạn cao <b>đúng ${GATE_MARK} cm</b> bị từ chối! Luật nói "từ ${GATE_MARK} trở lên" — phải dùng <code>&gt; ${GATE_MARK - 1}</code>.`);
  }
  markActive(gateKidBtns, null);
}
gateKidBtns.forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); runGate(btn); }));
btnGateBug.addEventListener('click', e => {
  e.stopPropagation();
  gateBug = !gateBug;
  btnGateBug.textContent = `🐞 Code dùng "> 120": ${gateBug ? 'BẬT' : 'TẮT'}`;
  btnGateBug.classList.toggle('bug-on', gateBug);
  resetGateStage();
  renderGateCode();
  gateFeedback.textContent = gateBug ? 'Lỗi đang BẬT: bấm "👦 Đúng 120 cm" xem sao!' : 'Đã sửa: code dùng "> 119".';
});
renderGateCode();
resetGateStage();
/* ===== LAB 3 (Slide 5): BẪY NHẢY CÓC ===== */
const JUMP_STEP_MS = 320, JUMP_GOAL = 10, JUMP_LAST_LEVEL = 3;
const JUMP_MODES = {
  eq1:   { btn: 'btnJumpEq1',   inc: 1, rule: 'eq', subtract: false, maxClicks: 12 },
  eq3:   { btn: 'btnJumpEq3',   inc: 3, rule: 'eq', subtract: false, maxClicks: 6 },
  gt3:   { btn: 'btnJumpGt3',   inc: 3, rule: 'gt', subtract: true,  maxClicks: 10 },
  noSub: { btn: 'btnJumpNoSub', inc: 3, rule: 'gt', subtract: false, maxClicks: 6 }
};
const JUMP_RESULT = {
  eq1: () => ok('✅ Điểm đi 1, 2, … 10: đúng lúc <b>bằng 10</b> thì lên cấp; 11, 12 không lên nữa. Chỉ lên cấp <b>một lần</b>.'),
  eq3: () => bad('🐸 Điểm đi 3, 6, 9, 12, 15, 18 — <b>nhảy qua 10</b> nên <code>điểm = 10</code> không bao giờ đúng. Không lên cấp!'),
  gt3: () => ok('✅ <code>điểm &gt; 9</code> bắt được 12 rồi 11; trừ 10 để đếm lại cho cấp sau. Lên tới màn 3!'),
  noSub: () => bad('🐞 12, 15, 18… đều <b>&gt; 9</b> nên click nào cũng lên cấp: <code>màn hiện tại</code> tăng vọt chỉ sau vài click!')
};
const jumpEls = { score: document.getElementById('jumpScore'), level: document.getElementById('jumpLevel'), clicks: document.getElementById('jumpClicks'), log: document.getElementById('jumpLog'), feedback: document.getElementById('jumpFeedback') };
const jumpBtns = Object.values(JUMP_MODES).map(m => document.getElementById(m.btn));
let jumpRunId = 0;
function renderJumpHud(s) {
  jumpEls.score.textContent = String(s.score);
  jumpEls.level.textContent = String(s.level);
  jumpEls.level.className = s.level > JUMP_LAST_LEVEL ? 'no' : '';
  jumpEls.clicks.textContent = String(s.clicks);
}
function resetJump() {
  jumpRunId++;
  jumpBtns.forEach(b => { b.disabled = false; });
  markActive(jumpBtns, null);
  renderJumpHud({ score: 0, level: 1, clicks: 0 });
  jumpEls.log.innerHTML = '<span class="jump-empty">Nhật ký điểm sau mỗi click sẽ hiện ở đây</span>';
}
function addJumpChip(text, cls) {
  const chip = document.createElement('span');
  chip.className = `jump-chip ${cls}`;
  chip.textContent = text;
  jumpEls.log.appendChild(chip);
}
async function runJump(modeKey) {
  const mode = JUMP_MODES[modeKey];
  resetJump();
  const runId = jumpRunId;
  jumpEls.log.innerHTML = '';
  jumpBtns.forEach(b => { b.disabled = true; });
  markActive(jumpBtns, document.getElementById(mode.btn));
  jumpEls.feedback.textContent = `Đang click Ngôi sao: mỗi lần +${mode.inc} điểm...`;
  let s = { score: 0, level: 1, clicks: 0 };
  while (s.clicks < mode.maxClicks && s.level < JUMP_LAST_LEVEL + (mode.subtract ? 0 : 3)) {
    await sleep(JUMP_STEP_MS);
    if (runId !== jumpRunId) return;
    const score = s.score + mode.inc;
    const levelUp = mode.rule === 'eq' ? score === JUMP_GOAL : score > JUMP_GOAL - 1;
    const level = levelUp ? s.level + 1 : s.level;
    s = { score: levelUp && mode.subtract ? score - JUMP_GOAL : score, level, clicks: s.clicks + 1 };
    addJumpChip(levelUp ? `${score} ⬆️` : String(score), levelUp ? (level > JUMP_LAST_LEVEL ? 'up bad' : 'up') : '');
    renderJumpHud(s);
    if (mode.subtract && s.level === JUMP_LAST_LEVEL) break;
  }
  jumpBtns.forEach(b => { b.disabled = false; });
  markActive(jumpBtns, null);
  jumpEls.feedback.innerHTML = JUMP_RESULT[modeKey]();
}
Object.entries(JUMP_MODES).forEach(([key, mode]) => {
  document.getElementById(mode.btn).addEventListener('click', e => { e.stopPropagation(); runJump(key); });
});
document.getElementById('btnJumpReset').addEventListener('click', e => {
  e.stopPropagation(); resetJump();
  jumpEls.feedback.textContent = 'Bấm một nút để máy tự click Ngôi sao nhiều lần.';
});
resetJump();
/* ===== LAB 4 (Slide 7): ĐÈN GIAO THÔNG ===== */
const LIGHT_TICK_MS = 100, LIGHT_CYCLES = 2, LIGHT_CAR_STEP = 1.6;
const LIGHT_CAR_START = 4, LIGHT_CAR_END = 92;
const LIGHT_PHASES = [ { value: 1, ticks: 12 }, { value: 2, ticks: 12 }, { value: 3, ticks: 6 } ];   // 1 đỏ · 2 xanh · 3 vàng
const LIGHT_RED = 1, LIGHT_GREEN = 2, LIGHT_BUG_LIMIT = 3;
const lightEls = { val: document.getElementById('lightVal'), red: document.getElementById('lightRed'), car: document.getElementById('lightCar'), code: document.getElementById('lightCode'), feedback: document.getElementById('lightFeedback'), r: document.getElementById('lightR'), y: document.getElementById('lightY'), g: document.getElementById('lightG') };
const btnLightRun = document.getElementById('btnLightRun');
const btnLightBug = document.getElementById('btnLightBug');
let lightBug = false, lightRunId = 0;
const carMayMove = v => (lightBug ? v < LIGHT_BUG_LIMIT : v === LIGHT_GREEN);
function renderLightCode() {
  const cond = lightBug ? `đèn</span> &lt; <span class="block-arg">${LIGHT_BUG_LIMIT}` : `đèn</span> = <span class="block-arg">${LIGHT_GREEN}`;
  lightEls.code.innerHTML = `<span class="block control">nếu &lt;<span class="block-arg">${cond}</span>&gt; thì di chuyển</span>`;
}
function renderLight(v, redRuns, carX, ranRed) {
  lightEls.val.textContent = String(v);
  lightEls.red.textContent = String(redRuns);
  lightEls.red.className = redRuns > 0 ? 'no' : '';
  lightEls.r.classList.toggle('on', v === 1);
  lightEls.g.classList.toggle('on', v === 2);
  lightEls.y.classList.toggle('on', v === 3);
  lightEls.car.style.left = carX + '%';
  lightEls.car.classList.toggle('ran-red', ranRed);
}
function stopLight(message) {
  lightRunId++;
  btnLightRun.disabled = false;
  if (message) lightEls.feedback.textContent = message;
}
async function runLight() {
  stopLight();
  const runId = lightRunId;
  btnLightRun.disabled = true;
  let carX = LIGHT_CAR_START, redRuns = 0;
  renderLight(LIGHT_RED, redRuns, carX, false);
  lightEls.feedback.textContent = 'Đèn đang chạy: đỏ → xanh → vàng...';
  for (let cycle = 0; cycle < LIGHT_CYCLES; cycle++) {
    for (const phase of LIGHT_PHASES) {
      let movedThisRed = false;
      for (let t = 0; t < phase.ticks; t++) {
        await sleep(LIGHT_TICK_MS);
        if (runId !== lightRunId) return;
        const moves = carMayMove(phase.value);
        if (moves) carX = carX + LIGHT_CAR_STEP > LIGHT_CAR_END ? LIGHT_CAR_START : carX + LIGHT_CAR_STEP;
        const ranRed = moves && phase.value === LIGHT_RED;
        if (ranRed && !movedThisRed) { movedThisRed = true; redRuns++; }
        renderLight(phase.value, redRuns, carX, ranRed);
      }
    }
  }
  btnLightRun.disabled = false;
  lightEls.feedback.innerHTML = redRuns === 0
    ? ok('🚗 Xe chỉ chạy khi <code>đèn = 2</code> (xanh): <b>0</b> lần vượt đèn đỏ!')
    : bad(`🚨 <code>đèn &lt; 3</code> đúng cả khi đèn = 1 (đỏ)! Xe đã vượt đèn đỏ <b>${redRuns}</b> lần. Chọn phép so sánh khớp <b>đúng một</b> giá trị: <code>đèn = 2</code>.`);
}
btnLightRun.addEventListener('click', e => { e.stopPropagation(); runLight(); });
document.getElementById('btnLightStop').addEventListener('click', e => { e.stopPropagation(); stopLight('Đã dừng. Bấm ▶️ để chạy lại!'); });
btnLightBug.addEventListener('click', e => {
  e.stopPropagation();
  lightBug = !lightBug;
  btnLightBug.textContent = `🐞 Xe dùng "đèn < 3": ${lightBug ? 'BẬT' : 'TẮT'}`;
  btnLightBug.classList.toggle('bug-on', lightBug);
  renderLightCode();
  stopLight(lightBug ? 'Lỗi đang BẬT: bấm ▶️ và nhìn xe lúc đèn đỏ!' : 'Đã sửa: xe dùng "đèn = 2".');
  renderLight(LIGHT_RED, 0, LIGHT_CAR_START, false);
});
renderLightCode();
renderLight(LIGHT_RED, 0, LIGHT_CAR_START, false);
/* ===== CHECKLIST RÀ SOÁT ===== */
const finalItems = document.querySelectorAll('#finalChecklist li');
const checkFill = document.getElementById('checkFill');
const checkStatus = document.getElementById('checkStatus');
function renderChecklist() {
  const done = document.querySelectorAll('#finalChecklist li.checked').length;
  checkFill.style.width = (done / finalItems.length) * 100 + '%';
  checkStatus.textContent = done === finalItems.length ? '🎉 Tuyệt vời! Em đã hoàn thành mọi mục — nhớ lưu dự án nhé!' : `${done} / ${finalItems.length} mục hoàn thành`;
}
finalItems.forEach(li => li.addEventListener('click', e => { e.stopPropagation(); li.classList.toggle('checked'); renderChecklist(); }));
renderChecklist();
