const escapeHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ok = t => `<span style="color:#15803d;">${t}</span>`;
const bad = t => `<span style="color:#dc2626;">${t}</span>`;
const setButtonsDisabled = (buttons, disabled) => buttons.forEach(b => { b.disabled = disabled; });
/* ===== Tiện ích clone (dùng chung cho các lab) ===== */
const CLONE_FALL_PX = 16;          // mỗi bước mô phỏng, giọt rơi xuống bao nhiêu px
const CLONE_FLOOR_TOP = 84;        // độ cao (px) của "đáy" trong sân khấu
function makeDrop(stage, leftPct, emoji, label = '') {
  const el = document.createElement('span');
  el.className = 'clone-drop';
  el.style.left = leftPct + '%';
  el.dataset.y = '0';
  el.style.top = '0px';
  el.innerHTML = emoji + (label ? `<span class="drop-x">${escapeHtml(label)}</span>` : '');
  stage.appendChild(el);
  return el;
}
function moveDown(el, stepPx = CLONE_FALL_PX) {
  const y = Math.min((Number(el.dataset.y) || 0) + stepPx, CLONE_FLOOR_TOP);
  el.dataset.y = y;
  el.style.top = y + 'px';
}
/* ===== BÌNH CHỌN KHỞI ĐỘNG ===== */
const pollFeedback = document.getElementById('pollFeedback');
const pollButtons = document.querySelectorAll('.btn-poll');
const POLL_FEEDBACK = [
  bad('Kéo tay 20 sprite thì rất mất công, và project sẽ nặng! Hôm nay có cách nhàn hơn nhiều.'),
  ok('🎉 Đúng rồi! Viết code MỘT lần cho bản gốc, Scratch tự tạo ra các bản sao chạy độc lập.'),
  bad('Vẽ 20 hình cũng tốn công. Clone cho phép dùng chung một hình và nhân bản bao nhiêu tùy ý.')
];
pollButtons.forEach(btn => btn.addEventListener('click', e => {
  e.stopPropagation();
  const choice = Number(btn.dataset.poll);
  pollButtons.forEach(b => b.classList.remove('picked', 'wrongpick'));
  btn.classList.add(choice === 1 ? 'picked' : 'wrongpick');
  pollFeedback.innerHTML = POLL_FEEDBACK[choice];
}));
/* ===== PHÒNG THÍ NGHIỆM 1 — Quy tắc vàng: ai rơi? ===== */
const RULE_STEP_MS = 260, RULE_FALL_STEPS = 6;
const ruleStage = document.getElementById('ruleStage');
const ruleOrigEl = document.getElementById('ruleOrig');
const ruleFeedback = document.getElementById('ruleFeedback');
const ruleButtons = [document.getElementById('btnRuleOk'), document.getElementById('btnRuleBad')];
let ruleRun = 0;
async function runRuleLab(isGoodCode) {
  const runId = ++ruleRun;
  ruleStage.querySelectorAll('.clone-drop').forEach(el => el.remove());
  ruleOrigEl.dataset.y = '6';
  ruleOrigEl.style.top = '6px';
  setButtonsDisabled(ruleButtons, true);
  const clones = [18, 46, 74].map(left => makeDrop(ruleStage, left, '💧'));
  const movers = isGoodCode ? clones : [ruleOrigEl];
  for (let s = 0; s < RULE_FALL_STEPS; s++) {
    await sleep(RULE_STEP_MS);
    if (runId !== ruleRun) return;
    movers.forEach(el => moveDown(el));
  }
  setButtonsDisabled(ruleButtons, false);
  ruleFeedback.innerHTML = isGoodCode
    ? ok('🎉 Ba bản sao đều rơi xuống — mỗi bản sao chạy khối "khi tôi bắt đầu là một bản sao" của chính nó. Bản gốc đứng yên ở trên!')
    : bad('💡 Chỉ bản gốc rơi! Bản sao không chạy lại khối "khi bấm vào 🏳️", nên chúng đứng yên ở trên. Chuyển động phải đặt trong khối của clone.');
}
document.getElementById('btnRuleOk').addEventListener('click', e => { e.stopPropagation(); runRuleLab(true); });
document.getElementById('btnRuleBad').addEventListener('click', e => { e.stopPropagation(); runRuleLab(false); });
/* ===== PHÒNG THÍ NGHIỆM 2 — Một giọt mưa ===== */
const CLONE_SPAWN_STEPS = 6, CLONE_TOTAL_STEPS = 16, CLONE_STEP_MS = 230;
const CLONE_MODES = {
  good:     { hideOrig: true,  deleteClones: true,  msg: ok('🎉 Mỗi giọt rơi xong thì tự xóa, nên số bản sao về 0. Bản gốc đã ẩn nên không lộ ra.') },
  nodelete: { hideOrig: true,  deleteClones: false, msg: bad('💡 Các bản sao nằm im ở đáy — không ai xóa chúng! Trong game thật, chúng tích tụ và máy chạy chậm dần.') },
  nohide:   { hideOrig: false, deleteClones: true,  msg: bad('💡 Bản gốc 🐸 vẫn hiện trên sân khấu — em quên khối "ẩn" ở khối cờ xanh.') }
};
const cloneStage = document.getElementById('cloneStage');
const cloneOrigEl = document.getElementById('cloneOrig');
const cloneCountEl = document.getElementById('cloneCount');
const cloneStatusEl = document.getElementById('cloneStatus');
const cloneFeedback = document.getElementById('cloneFeedback');
const cloneButtons = [document.getElementById('btnCloneGood'), document.getElementById('btnCloneNoDel'), document.getElementById('btnCloneNoHide')];
let cloneRun = 0;
async function runCloneLab(mode) {
  const plan = CLONE_MODES[mode];
  const runId = ++cloneRun;
  cloneStage.querySelectorAll('.clone-drop').forEach(el => el.remove());
  cloneOrigEl.classList.toggle('gone', plan.hideOrig);
  setButtonsDisabled(cloneButtons, true);
  cloneStatusEl.textContent = 'Đang chạy…';
  for (let step = 0; step < CLONE_TOTAL_STEPS; step++) {
    if (step < CLONE_SPAWN_STEPS) makeDrop(cloneStage, 8 + Math.random() * 84, '💧');
    cloneStage.querySelectorAll('.clone-drop:not(.pile)').forEach(el => {
      const y = (Number(el.dataset.y) || 0) + CLONE_FALL_PX;
      if (y < CLONE_FLOOR_TOP) { moveDown(el); return; }
      if (plan.deleteClones) el.remove();
      else { el.dataset.y = CLONE_FLOOR_TOP; el.style.top = CLONE_FLOOR_TOP + 'px'; el.classList.add('pile'); }
    });
    cloneCountEl.textContent = cloneStage.querySelectorAll('.clone-drop').length;
    await sleep(CLONE_STEP_MS);
    if (runId !== cloneRun) return;
  }
  const alive = cloneStage.querySelectorAll('.clone-drop').length;
  cloneCountEl.textContent = alive;
  cloneStatusEl.textContent = alive === 0 ? 'Không còn bản sao nào' : `Còn ${alive} bản sao nằm đáy`;
  setButtonsDisabled(cloneButtons, false);
  cloneFeedback.innerHTML = plan.msg;
}
document.getElementById('btnCloneGood').addEventListener('click', e => { e.stopPropagation(); runCloneLab('good'); });
document.getElementById('btnCloneNoDel').addEventListener('click', e => { e.stopPropagation(); runCloneLab('nodelete'); });
document.getElementById('btnCloneNoHide').addEventListener('click', e => { e.stopPropagation(); runCloneLab('nohide'); });
/* ===== PHÒNG THÍ NGHIỆM 3 — Ba giọt, ba vị trí (đoán trước) ===== */
const RAND_STEP_MS = 220, RAND_FALL_STEPS = 6, RAND_MIN_X = -240, RAND_MAX_X = 240;
const randStage = document.getElementById('randStage');
const randFeedback = document.getElementById('randFeedback');
const btnRandRun = document.getElementById('btnRandRun');
const guessButtons = [document.getElementById('btnGuessSame'), document.getElementById('btnGuessDiff')];
let randGuess = null, randRun = 0;
const xToPct = x => 6 + ((x - RAND_MIN_X) / (RAND_MAX_X - RAND_MIN_X)) * 88;
guessButtons.forEach(btn => btn.addEventListener('click', e => {
  e.stopPropagation();
  randGuess = btn.dataset.guess;
  guessButtons.forEach(b => b.classList.toggle('active', b === btn));
  btnRandRun.disabled = false;
  randFeedback.textContent = `Em đoán: ${randGuess === 'same' ? 'cùng một chỗ' : 'khác chỗ'}. Bấm ▶ để kiểm tra!`;
}));
async function runRandLab() {
  if (!randGuess) return;
  const guess = randGuess;
  randGuess = null;
  const runId = ++randRun;
  guessButtons.forEach(b => { b.classList.remove('active'); b.disabled = true; });
  btnRandRun.disabled = true;
  randStage.querySelectorAll('.clone-drop').forEach(el => el.remove());
  const xs = [0, 1, 2].map(() => Math.round(RAND_MIN_X + Math.random() * (RAND_MAX_X - RAND_MIN_X)));
  const drops = xs.map(x => makeDrop(randStage, xToPct(x), '💧', `x: ${x}`));
  for (let s = 0; s < RAND_FALL_STEPS; s++) {
    await sleep(RAND_STEP_MS);
    if (runId !== randRun) return;
    drops.forEach(el => moveDown(el, 14));
  }
  const allSame = xs.every(x => x === xs[0]);
  const actual = allSame ? 'same' : 'diff';
  guessButtons.forEach(b => { b.disabled = false; });
  const detail = `Vị trí x của ba giọt: ${xs.join(', ')}.`;
  randFeedback.innerHTML = guess === actual
    ? ok(`🎉 Đúng rồi! ${detail} ${allSame ? 'Trùng hợp cả ba giống nhau — bấm chạy lại để thấy khác chỗ.' : 'Mỗi bản sao tự chạy "chọn số ngẫu nhiên" của riêng nó nên vị trí khác nhau.'}`)
    : bad(`💡 Chưa đúng. ${detail} Mỗi bản sao có một lần "chọn số ngẫu nhiên" riêng, nên thường khác chỗ.`);
}
btnRandRun.addEventListener('click', e => { e.stopPropagation(); runRandLab(); });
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
