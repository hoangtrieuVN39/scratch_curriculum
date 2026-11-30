/* ===== Hằng số & tiện ích dùng chung ===== */
const LAB_FRAME_MS = 33;          // 1 "khung hình" mô phỏng (Scratch thật ~33ms)
const isActive = id => document.getElementById(id).classList.contains('active');
const escapeHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ok = t => `<span style="color:#15803d;">${t}</span>`;
const bad = t => `<span style="color:#dc2626;">${t}</span>`;
function markActive(buttons, activeBtn) { buttons.forEach(b => b.classList.toggle('active', b === activeBtn)); }
function shakeStage(stage) { stage.classList.remove('shake-it'); void stage.offsetWidth; stage.classList.add('shake-it'); }
/* ===== BỆ ĐÁ: bộ máy mô phỏng đúng thứ tự khối lệnh Scratch ===== */
const PLAT = Object.freeze({
  CHAR_SIZE: 30, PLATFORM_H: 20,
  RUN_PX: 4, JUMP_VY: 12, GRAVITY: -1,
  VIEW_W: 480, EDGE_X: 225,
  FENCE_BOTTOM_Y: -180,   // Scratch luôn chừa lại một mẩu nhân vật trên Sân khấu → tâm nhân vật không xuống thấp hơn -180
  FENCE_TOP_Y: 180,
  STAND_DY: 22,           // tâm nhân vật nằm cao hơn tâm bệ chừng này khi đứng (lún nhẹ vì Scratch kiểm tra chạm sau khi di chuyển)
  TICK_MS: 33, JUMP_PULSE_MS: 90, JUMP_RUN_MS: 700
});
const PLAT_KEYS = Object.freeze({ ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'jump', ' ': 'jump' });
const boxesTouch = (x, y, p) => Math.abs(x - p.x) < (PLAT.CHAR_SIZE + p.w) / 2 && Math.abs(y - p.y) < (PLAT.CHAR_SIZE + PLAT.PLATFORM_H) / 2;
const clampNum = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
/* Một khung hình của vòng lặp "liên tục": đi ngang → hỏi chạm bệ → nhảy → thay đổi y.
   cfg.guard: có điều kiện "vy < 1" · cfg.jumpAnywhere: lỗi — điều kiện nhảy không hỏi "đang chạm bệ?" */
function platformStep(state, input, cfg) {
  const dx = (input.right ? PLAT.RUN_PX : 0) - (input.left ? PLAT.RUN_PX : 0);
  const x = clampNum(state.x + dx, -PLAT.EDGE_X, PLAT.EDGE_X);
  const hitAt = y => cfg.platforms.find(p => boxesTouch(x, y, p)) || null;
  let y = state.y;
  let vy = state.vy;
  if (hitAt(y) && (!cfg.guard || vy < 1)) vy = 0;
  else vy += PLAT.GRAVITY;
  const airJump = !!(input.jump && cfg.jumpAnywhere && !hitAt(y));
  if (input.jump && (cfg.jumpAnywhere || hitAt(y))) vy = PLAT.JUMP_VY;
  y = clampNum(y + vy, PLAT.FENCE_BOTTOM_Y, PLAT.FENCE_TOP_Y);
  const touching = hitAt(y);
  return {
    x, y, vy,
    touchId: touching ? touching.id : null,
    grounded: touching !== null && vy <= 0,
    airJump,
    fell: cfg.fallY !== null && y < cfg.fallY
  };
}
function detectPlatEvents(prev, next, cfg) {
  const events = [];
  const arrived = next.grounded && !prev.grounded;
  if (next.fell && !prev.fell) events.push('fell');
  if (arrived && !cfg.guard && prev.vy > 0) events.push('stuck');
  else if (arrived) events.push('landed');
  if (prev.grounded && !next.grounded) events.push(next.vy > 0 ? 'jumped' : 'walkedOff');
  if (cfg.guard && next.touchId && next.vy > 0 && !(prev.touchId && prev.vy > 0)) events.push('passing');
  if (next.airJump && !prev.airJump) events.push('airJump');
  return events;
}
/* Dựng sân khấu mini (bệ, vật phẩm, nhân vật, bảng thông số) bằng % nên không cần vẽ lại khi đổi cỡ cửa sổ */
function buildPlatStage(stage, view, platforms, opts = {}) {
  const toLeft = x => ((x + PLAT.VIEW_W / 2) / PLAT.VIEW_W) * 100;
  const toBottom = y => ((y - view.bottom) / view.height) * 100;
  stage.innerHTML = '';
  stage.style.aspectRatio = `${PLAT.VIEW_W} / ${view.height}`;
  if (opts.pit) {
    const pit = document.createElement('div');
    pit.className = 'plat-pit';
    pit.textContent = '🕳️ VỰC — rơi xuống đây là mất mạng';
    stage.appendChild(pit);
  }
  const platformEls = new Map();
  platforms.forEach(p => {
    const el = document.createElement('div');
    el.className = 'plat' + (p.ground ? ' ground' : '');
    el.style.left = toLeft(p.x) + '%';
    el.style.bottom = toBottom(p.y) + '%';
    el.style.width = (p.w / PLAT.VIEW_W) * 100 + '%';
    el.style.height = (PLAT.PLATFORM_H / view.height) * 100 + '%';
    el.textContent = p.name;
    stage.appendChild(el);
    platformEls.set(p.id, el);
  });
  const itemEls = new Map();
  (opts.items || []).forEach(it => {
    const el = document.createElement('div');
    el.className = 'plat-item' + (it.cls ? ' ' + it.cls : '');
    el.style.left = toLeft(it.x) + '%';
    el.style.bottom = toBottom(it.y) + '%';
    el.textContent = it.emoji;
    stage.appendChild(el);
    itemEls.set(it.id, el);
  });
  const charEl = document.createElement('div');
  charEl.className = 'plat-char' + (opts.travel ? ' travel' : '');
  charEl.style.width = (PLAT.CHAR_SIZE / PLAT.VIEW_W) * 100 + '%';
  charEl.style.height = (PLAT.CHAR_SIZE / view.height) * 100 + '%';
  charEl.textContent = opts.charEmoji || '🐱';
  stage.appendChild(charEl);
  const bubbleEl = document.createElement('div');
  bubbleEl.className = 'plat-bubble';
  stage.appendChild(bubbleEl);
  const hudEl = document.createElement('div');
  hudEl.className = 'plat-hud';
  stage.appendChild(hudEl);
  function placeChar(x, y) {
    charEl.style.left = toLeft(x) + '%';
    charEl.style.bottom = toBottom(y) + '%';
    bubbleEl.style.left = toLeft(clampNum(x, -170, 170)) + '%';
    bubbleEl.style.bottom = toBottom(y + 36) + '%';
  }
  function sayBubble(text) { bubbleEl.textContent = text || ''; bubbleEl.classList.toggle('show', !!text); }
  function setPlatformX(id, x) { platformEls.get(id).style.left = toLeft(x) + '%'; }
  return { charEl, hudEl, platformEls, itemEls, placeChar, sayBubble, setPlatformX };
}
/* Phòng thí nghiệm bệ đá có thể điều khiển bằng nút hoặc bàn phím (click Sân khấu để nhận phím) */
function createPlatformLab(opts) {
  const stage = document.getElementById(opts.stageId);
  const feedbackEl = document.getElementById(opts.feedbackId);
  const ui = buildPlatStage(stage, opts.view, opts.platforms, { pit: opts.pit, charEmoji: opts.charEmoji });
  const input = { left: false, right: false, jump: false };
  const pulseTokens = { left: 0, right: 0, jump: 0 };
  let cfg = { fallY: null, guard: true, jumpAnywhere: false, ...opts.config, platforms: opts.platforms };
  let state = null;
  let timer = null;
  const platformName = id => (opts.platforms.find(p => p.id === id) || {}).name || '';

  function say(html) { feedbackEl.innerHTML = html; }
  function render() {
    ui.placeChar(state.x, state.y);
    ui.platformEls.forEach((el, id) => el.classList.toggle('touch', state.touchId === id));
    const touchHtml = state.touchId ? '<b class="ok">✅ ' + platformName(state.touchId) + '</b>' : '<b class="no">❌ không</b>';
    ui.hudEl.innerHTML = 'y: <b>' + Math.round(state.y) + '</b> · vy: <b>' + state.vy + '</b> · đang chạm bệ? ' + touchHtml;
  }
  function isSettled() {
    const idle = !input.left && !input.right && !input.jump;
    return state.fell || (idle && state.grounded && state.vy === 0);
  }
  function stopLoop() { if (timer) { clearInterval(timer); timer = null; } }
  function tick() {
    const prev = state;
    state = platformStep(prev, input, cfg);
    render();
    const events = detectPlatEvents(prev, state, cfg);
    if (events.length) opts.onEvents(events, { state, prev, cfg, say });
    if (isSettled()) stopLoop();
  }
  function kick() {
    if (state.fell) return;
    tick();
    if (!timer && !isSettled()) timer = setInterval(tick, PLAT.TICK_MS);
  }
  function setKey(key, down) { input[key] = down; if (down) kick(); }
  function pulse(key, ms) {
    const token = ++pulseTokens[key];
    input[key] = true;
    kick();
    setTimeout(() => { if (token === pulseTokens[key]) input[key] = false; }, ms);
  }
  function releaseAll() { input.left = false; input.right = false; input.jump = false; Object.keys(pulseTokens).forEach(k => { pulseTokens[k]++; }); }
  function reset() {
    stopLoop();
    releaseAll();
    state = { ...opts.start, vy: 0, fell: false, airJump: false };
    render();
    say(opts.idleMessage);
  }
  function bindControls(root) {
    root.querySelectorAll('[data-hold]').forEach(btn => {
      const key = btn.dataset.hold;
      btn.addEventListener('pointerdown', e => { e.stopPropagation(); setKey(key, true); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(type => btn.addEventListener(type, () => { input[key] = false; }));
      btn.addEventListener('click', e => e.stopPropagation());
    });
    root.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('pointerdown', e => { e.stopPropagation(); pulse('jump', PLAT.JUMP_PULSE_MS); });
      btn.addEventListener('click', e => e.stopPropagation());
    });
  }
  stage.setAttribute('tabindex', '0');
  stage.addEventListener('keydown', e => {
    if (e.key === 'Escape') { stage.blur(); return; }
    const key = PLAT_KEYS[e.key];
    if (!key) return;
    e.preventDefault(); e.stopPropagation();
    if (!input[key]) setKey(key, true);
  });
  stage.addEventListener('keyup', e => {
    const key = PLAT_KEYS[e.key];
    if (!key) return;
    e.stopPropagation();
    input[key] = false;
  });
  stage.addEventListener('blur', releaseAll);

  reset();
  return {
    reset, kick, setKey, pulse, bindControls, isSettled,
    setConfig: patch => { cfg = { ...cfg, ...patch }; },
    getState: () => state,
    movePlatform: (id, x) => { opts.platforms.find(p => p.id === id).x = x; ui.setPlatformX(id, x); },
    say, stage
  };
}
/* ===== LAB A — nhảy từ dưới bệ lên: đủ 3 mảnh ghép vs thiếu "vy < 1" vs nhảy không cần chạm bệ ===== */
const LA_GROUND_Y = -170, LA_BED_Y = -105, LA_BED_W = 170;
const labA = createPlatformLab({
  stageId: 'platStageA', feedbackId: 'platFeedbackA', pit: false, charEmoji: '🐱',
  view: { bottom: -180, height: 240 },
  platforms: [
    { id: 'dat', name: 'mặt đất', x: 0, y: LA_GROUND_Y, w: 480, ground: true },
    { id: 'be', name: 'bệ', x: 0, y: LA_BED_Y, w: LA_BED_W }
  ],
  start: { x: 0, y: LA_GROUND_Y + PLAT.STAND_DY - 1, touchId: 'dat', grounded: true },
  config: { guard: true, jumpAnywhere: false },
  idleMessage: 'Nhân vật đứng dưới bệ. Bấm <b>⬆️ Nhảy 1 lần</b> hoặc giữ <b>⏫ Giữ phím [phím trắng]</b> rồi đổi sang cách bị lỗi để so sánh!',
  onEvents(events, { say, state, cfg }) {
    if (events.includes('stuck')) say(bad('🤕 Dính trần! Đầu chạm bệ → <b>đang chạm bệ?</b> = ✅ → vy bị đặt về 0 → lơ lửng mãi. Nhấn ⬅ hoặc ➡ trên bàn phím để thoát.'));
    else if (events.includes('airJump')) say(bad('🛸 Nhảy giữa trời! Khối nhảy không hỏi "đang chạm bệ?" nên cứ giữ phím [phím trắng] là <b>vy = 12</b> mãi — nhân vật bay lên không rơi.'));
    else if (events.includes('landed')) say(state.touchId === 'be'
      ? ok('🎉 Tới đỉnh (vy &le; 0) mới "dừng" → nhân vật đáp lên mặt bệ!')
      : '🛬 Đứng lại trên mặt đất.');
    else if (events.includes('passing')) say('👻 Đang chui lên qua bệ: <b>vy &gt; 0</b> nên khối "đặt vy thành 0" chưa chạy. Cứ bay tiếp!');
    else if (events.includes('jumped')) say(cfg.jumpAnywhere ? '🦘 Bật nhảy, vy = 12…' : '🦘 Bật nhảy! Vì đang chạm mặt đất nên khối nhảy được phép chạy.');
    else if (events.includes('walkedOff')) say('🍂 Hết bệ: không chạm bệ nào → vy giảm dần → rơi!');
  }
});
const laBtns = [document.getElementById('btnAOk'), document.getElementById('btnANoGuard'), document.getElementById('btnAAnywhere')];
const LA_MODES = Object.freeze([{ guard: true, jumpAnywhere: false }, { guard: false, jumpAnywhere: false }, { guard: true, jumpAnywhere: true }]);
function chooseA(idx) {
  labA.setConfig(LA_MODES[idx]);
  labA.reset();
  laBtns.forEach((b, i) => { b.classList.toggle('active', i === idx && idx === 0); b.classList.toggle('bug-on', i === idx && idx !== 0); });
}
laBtns.forEach((btn, i) => btn.addEventListener('click', e => { e.stopPropagation(); chooseA(i); }));
document.getElementById('btnAReset').addEventListener('click', e => { e.stopPropagation(); labA.reset(); });
labA.bindControls(document.getElementById('labA'));
/* ===== LAB B — LT1: 4 bệ liên hoàn, nhảy sang bệ kế (tự động) ===== */
const LB_BED_W = 70, LB_FAR_X = 200, LB_NEAR_X = 120, LB_SETTLE_MAX_MS = 4000, LB_BEDS = 4;
const LB_PLATFORMS = [
  { id: 'be1', name: 'bệ1', x: -180, y: -100, w: LB_BED_W },
  { id: 'be2', name: 'bệ2', x: -80, y: -50, w: LB_BED_W },
  { id: 'be3', name: 'bệ3', x: 20, y: 0, w: LB_BED_W },
  { id: 'be4', name: 'bệ4', x: LB_NEAR_X, y: 50, w: LB_BED_W }
];
const labB = createPlatformLab({
  stageId: 'platStageB', feedbackId: 'platFeedbackB', pit: true, charEmoji: '🐱',
  view: { bottom: -180, height: 270 },
  platforms: LB_PLATFORMS,
  start: { x: -180, y: 0, touchId: null, grounded: false },
  config: { guard: true, jumpAnywhere: false, fallY: -170 },
  idleMessage: 'Bấm <b>🏳️ Bấm cờ xanh</b> để thả nhân vật từ y = 0 xuống bệ1, rồi bấm <b>🦘 Nhảy sang bệ kế</b> từng lần!',
  onEvents(events, { say, state }) {
    if (events.includes('fell')) { shakeStage(labB.stage); say(bad('🕳️ Nhảy hụt, rơi xuống vực! Bệ kế <b>xa hơn quãng nhảy</b> nên không chạm được. Bấm 🏳️ để chơi lại.')); }
    else if (events.includes('landed') && state.touchId) {
      const n = Number(state.touchId.slice(2));
      say(n === LB_BEDS ? ok('🎉 Lên tới <b>bệ4</b> — bệ cao nhất! 4 bệ liên hoàn xong rồi.') : ok(`✅ Đứng vững trên <b>bệ${n}</b>. Bấm 🦘 để nhảy lên bệ${n + 1}!`));
    }
  }
});
const btnBFlag = document.getElementById('btnBFlag');
const btnBJump = document.getElementById('btnBJump');
const btnBFar = document.getElementById('btnBFar');
let labBRunId = 0, labBFar = false;
function labBFlag() {
  labBRunId++;
  btnBJump.disabled = false;
  labB.reset();
  labB.kick();
  labB.say('Nhân vật rơi từ y = 0 xuống bệ1…');
}
async function labBJumpNext() {
  const startState = labB.getState();
  const cur = LB_PLATFORMS.find(p => p.id === startState.touchId);
  if (!cur || !startState.grounded) { labB.say('Chờ nhân vật đứng vững trên một bệ đã nhé (hoặc bấm 🏳️ Bấm cờ xanh).'); return; }
  if (cur.id === 'be' + LB_BEDS) { labB.say('Nhân vật đang ở bệ cao nhất rồi! Bấm 🏳️ để chơi lại.'); return; }
  const runId = ++labBRunId;
  btnBJump.disabled = true;
  const edgeX = cur.x + cur.w / 2;                 // mép phải của bệ đang đứng
  labB.setKey('right', true);                      // giữ ➡ đi tới mép
  while (labB.getState().x < edgeX) {
    await sleep(PLAT.TICK_MS);
    if (runId !== labBRunId || !isActive('slLT1')) return;
  }
  labB.pulse('jump', PLAT.JUMP_PULSE_MS);          // bật nhảy khi tới mép, vẫn giữ ➡
  labB.pulse('right', PLAT.JUMP_RUN_MS);
  for (let waited = 0; waited < LB_SETTLE_MAX_MS; waited += PLAT.TICK_MS * 2) {
    await sleep(PLAT.TICK_MS * 2);
    if (runId !== labBRunId || !isActive('slLT1')) return;
    if (labB.isSettled()) break;
  }
  if (runId === labBRunId) btnBJump.disabled = false;
}
btnBFlag.addEventListener('click', e => { e.stopPropagation(); labBFlag(); });
btnBJump.addEventListener('click', e => { e.stopPropagation(); labBJumpNext(); });
btnBFar.addEventListener('click', e => {
  e.stopPropagation();
  labBFar = !labBFar;
  labB.movePlatform('be4', labBFar ? LB_FAR_X : LB_NEAR_X);
  btnBFar.textContent = `📏 Bệ 4 đặt xa: ${labBFar ? 'BẬT' : 'TẮT'}`;
  btnBFar.classList.toggle('bug-on', labBFar);
  labBFlag();
  labB.say(labBFar ? 'Bệ 4 đã dời ra xa (x = 200). Bấm 🦘 từng lần và xem nhân vật có nhảy tới được bệ4 không!' : 'Bệ 4 về chỗ cũ (x = 120). Bấm 🦘 từng lần nào!');
});
labB.bindControls(document.getElementById('labB'));
/* ===== LAB C — LT2: ăn sao rồi chạm cờ đích (cờ chỉ mở khi số sao = 3) ===== */
const LC_BED_W = 80, LC_SAY_SHORT_MS = 1000, LC_SAY_LONG_MS = 3000, LC_HOP_MS = 550, LC_STARS_NEEDED = 3;
const LC_PLATFORMS = [
  { id: 'be1', name: 'bệ1', x: -180, y: -100, w: LC_BED_W },
  { id: 'be2', name: 'bệ2', x: -80, y: -50, w: LC_BED_W },
  { id: 'be3', name: 'bệ3', x: 20, y: 0, w: LC_BED_W },
  { id: 'be4', name: 'bệ4', x: 120, y: 50, w: LC_BED_W }
];
const LC_STARS = [
  { id: 'sao1', x: -80, y: -50 + 22 },
  { id: 'sao2', x: 20, y: 0 + 22 },
  { id: 'sao3', x: 100, y: 50 + 22 }
];
const LC_FLAG = { x: 150, y: 50 + 22 };
const LC_START = { x: -180, y: -100 + PLAT.STAND_DY };
const lcStage = document.getElementById('platStageC');
const lcUi = buildPlatStage(lcStage, { bottom: -180, height: 270 }, LC_PLATFORMS, {
  charEmoji: '🐱', travel: true,
  items: [
    ...LC_STARS.map(s => ({ id: s.id, x: s.x, y: s.y, emoji: '⭐' })),
    { id: 'flag', x: LC_FLAG.x, y: LC_FLAG.y, emoji: '🚩', cls: 'flag' }
  ]
});
const lcFeedback = document.getElementById('platFeedbackC');
const btnCFlag = document.getElementById('btnCFlag');
const btnCStar = document.getElementById('btnCStar');
const btnCGoal = document.getElementById('btnCGoal');
const btnCBug = document.getElementById('btnCBug');
let lcRunId = 0, lcCount = 0, lcBusy = false, lcOver = false, lcBug = false;
const lcSay = html => { lcFeedback.innerHTML = html; };
function lcRenderHud(extra) {
  lcUi.hudEl.innerHTML = 'số sao: <b>' + lcCount + '</b> / ' + LC_STARS_NEEDED + (extra ? ' · ' + extra : '');
}
function lcSyncButtons() {
  btnCStar.disabled = lcBusy || lcOver || lcCount >= LC_STARS_NEEDED;
  btnCGoal.disabled = lcBusy || lcOver;
}
function lcReset() {
  lcRunId++;
  lcCount = 0; lcBusy = false; lcOver = false;
  lcUi.itemEls.forEach((el, id) => el.classList.toggle('gone', false));
  lcUi.placeChar(LC_START.x, LC_START.y);
  lcUi.sayBubble('');
  lcRenderHud('');
  lcSyncButtons();
}
async function lcMoveTo(pos, runId) {
  lcUi.placeChar(pos.x, pos.y);
  await sleep(LC_HOP_MS);
  return runId === lcRunId && isActive('slLT2');
}
async function lcEatNextStar() {
  const star = LC_STARS[lcCount];
  if (!star || lcBusy || lcOver) return;
  const runId = lcRunId;
  lcBusy = true; lcSyncButtons();
  lcSay('Nhân vật nhảy tới ngôi sao…');
  if (!await lcMoveTo(star, runId)) return;
  lcUi.itemEls.get(star.id).classList.add('gone');
  lcCount++;
  lcRenderHud('');
  lcBusy = false; lcSyncButtons();
  lcSay(ok(`⭐ Chạm sao ${lcCount}: sao <b>ẩn</b> → <b>phát [ăn sao]</b> → Nhân vật nhận tin và <b>tăng số sao 1</b> → số sao = ${lcCount}.`) + (lcCount === LC_STARS_NEEDED ? ' Đủ 3 sao rồi, chạm cờ đích thôi!' : ''));
}
async function lcTouchGoal() {
  if (lcBusy || lcOver) return;
  const runId = lcRunId;
  lcBusy = true; lcSyncButtons();
  lcSay('Nhân vật chạy tới cờ đích…');
  if (!await lcMoveTo(LC_FLAG, runId)) return;
  const mayWin = lcBug || lcCount === LC_STARS_NEEDED;
  if (mayWin) {
    lcUi.sayBubble('Thắng màn! Đủ 3 sao!');
    lcSay(lcBug && lcCount < LC_STARS_NEEDED
      ? bad(`🐞 Quên <code>nếu &lt;số sao = 3&gt;</code>: chạm cờ là thắng luôn dù mới ăn ${lcCount} sao! Cờ nói "Đủ 3 sao!" mà thật ra còn thiếu.`)
      : ok('🎉 Đủ 3 sao: cờ nói "Thắng màn!" 3 giây rồi <b>dừng lại [tất cả]</b>.'));
    await sleep(LC_SAY_LONG_MS);
    if (runId !== lcRunId || !isActive('slLT2')) return;
    lcUi.sayBubble('');
    lcOver = true; lcBusy = false;
    lcRenderHud('game dừng');
    lcSyncButtons();
  } else {
    lcUi.sayBubble('Còn thiếu sao!');
    lcSay(ok(`🚫 Mới có ${lcCount} sao nên cờ chỉ nói "Còn thiếu sao!" 1 giây — chưa thắng. Đi ăn thêm sao nhé!`));
    await sleep(LC_SAY_SHORT_MS);
    if (runId !== lcRunId || !isActive('slLT2')) return;
    lcUi.sayBubble('');
    lcBusy = false; lcSyncButtons();
  }
}
btnCFlag.addEventListener('click', e => { e.stopPropagation(); lcReset(); lcSay('Cờ xanh: sao hiện lại, số sao = 0. Bấm <b>⭐ Đi ăn sao kế tiếp</b> hoặc thử <b>🏁 Chạm cờ đích</b> ngay khi chưa ăn sao!'); });
btnCStar.addEventListener('click', e => { e.stopPropagation(); lcEatNextStar(); });
btnCGoal.addEventListener('click', e => { e.stopPropagation(); lcTouchGoal(); });
btnCBug.addEventListener('click', e => {
  e.stopPropagation();
  lcBug = !lcBug;
  btnCBug.textContent = `🐞 Quên kiểm tra số sao: ${lcBug ? 'BẬT' : 'TẮT'}`;
  btnCBug.classList.toggle('bug-on', lcBug);
  lcReset();
  lcSay(lcBug ? 'Đã BẬT lỗi. Bấm <b>🏁 Chạm cờ đích</b> ngay lúc chưa có sao nào và xem chuyện gì xảy ra!' : 'Đã TẮT lỗi. Thử lại: chạm cờ khi chưa đủ sao.');
});
lcReset();
lcSay('Bấm <b>🏁 Chạm cờ đích</b> khi chưa ăn sao, rồi ăn đủ 3 sao và thử lại!');
/* ===== LAB D — B1: rơi xuống vực mất mạng (đủ 3 việc vs quên về chỗ cũ vs ngưỡng quá thấp) ===== */
const LD_LIVES = 3, LD_FALL_Y = -170, LD_LOW_FALL_Y = -300, LD_MAX_FRAMES = 400, LD_LOW_WAIT_FRAMES = 60;
const LD_PLATFORMS = [
  { id: 'be1', name: 'bệ1', x: -130, y: -100, w: 140 },
  { id: 'be2', name: 'bệ2', x: 150, y: -100, w: 140 }
];
const LD_START = { x: -100, y: -100 + PLAT.STAND_DY, vy: 0 };
const ldStage = document.getElementById('platStageD');
const ldUi = buildPlatStage(ldStage, { bottom: -190, height: 230 }, LD_PLATFORMS, { pit: true, charEmoji: '🐱' });
const ldFeedback = document.getElementById('platFeedbackD');
const ldBtns = [document.getElementById('btnDOk'), document.getElementById('btnDNoHome'), document.getElementById('btnDLow')];
let ldRunId = 0;
function ldRender(s, lives) {
  ldUi.placeChar(s.x, s.y);
  ldUi.hudEl.innerHTML = 'mạng: <b>' + (lives > 0 ? '❤️'.repeat(lives) : '💔') + '</b> · y: <b>' + Math.round(s.y) + '</b> · vy: <b>' + s.vy + '</b>';
}
function ldInit() {
  ldRunId++;
  ldUi.sayBubble('');
  ldRender({ ...LD_START, touchId: null }, LD_LIVES);
}
async function runLabD(mode, btn) {
  ldInit();
  const runId = ldRunId;
  ldBtns.forEach(b => b.classList.remove('active', 'bug-on'));
  btn.classList.add(mode === 'ok' ? 'active' : 'bug-on');
  const fallLimit = mode === 'low' ? LD_LOW_FALL_Y : LD_FALL_Y;
  const cfg = { platforms: LD_PLATFORMS, guard: true, jumpAnywhere: false, fallY: null };
  let s = { ...LD_START, touchId: 'be1', grounded: true };
  let lives = LD_LIVES, falls = 0, framesAtFence = 0;
  ldFeedback.textContent = 'Nhân vật đi sang phải, bước ra mép bệ1…';
  ldRender(s, lives);
  for (let frame = 0; frame < LD_MAX_FRAMES; frame++) {
    await sleep(LAB_FRAME_MS);
    if (runId !== ldRunId || !isActive('slIntro')) return;
    s = platformStep(s, { right: true }, cfg);                 // đang giữ ➡
    if (s.y < fallLimit) {                                      // nếu <tọa độ y < ngưỡng> thì
      lives--; falls++;
      if (lives >= 1 && mode === 'ok') {                        // đi tới điểm xuất phát; đặt vy thành 0
        shakeStage(ldStage);
        s = { ...LD_START, touchId: 'be1', grounded: true, x: LD_START.x };
        ldFeedback.innerHTML = bad(`💥 Rơi xuống vực! Mất 1 mạng, còn ${lives}. Nhân vật <b>về chỗ cũ</b> và vy = 0 để thử lại.`);
      }
    }
    if (s.y <= PLAT.FENCE_BOTTOM_Y) framesAtFence++;
    ldRender(s, lives);
    if (lives < 1) {
      ldUi.sayBubble('Hết mạng!');
      shakeStage(ldStage);
      ldFeedback.innerHTML = mode === 'ok'
        ? ok(`🎉 Đủ 3 việc: mỗi lần rơi mất đúng <b>1 mạng</b> rồi về chỗ cũ. Rơi ${falls} lần → <b>mạng &lt; 1</b> → nói "Hết mạng!" và <b>dừng lại [tất cả]</b>.`)
        : bad('💔 Quên <b>đi tới</b> điểm xuất phát: nhân vật vẫn nằm dưới vực nên <code>tọa độ y &lt; -170</code> đúng ở <b>mọi khung hình</b> — chỉ rơi 1 lần mà mất sạch 3 mạng!');
      return;
    }
    if (mode === 'low' && framesAtFence >= LD_LOW_WAIT_FRAMES) {
      ldFeedback.innerHTML = bad(`📏 Ngưỡng <code>-300</code> quá thấp: Scratch luôn giữ lại một mẩu nhân vật trên Sân khấu nên <b>y chỉ xuống tới -180</b> và không bao giờ nhỏ hơn -300. Rơi mãi mà <b>không mất mạng</b>!`);
      return;
    }
  }
}
ldBtns[0].addEventListener('click', e => { e.stopPropagation(); runLabD('ok', ldBtns[0]); });
ldBtns[1].addEventListener('click', e => { e.stopPropagation(); runLabD('noHome', ldBtns[1]); });
ldBtns[2].addEventListener('click', e => { e.stopPropagation(); runLabD('low', ldBtns[2]); });
ldInit();
