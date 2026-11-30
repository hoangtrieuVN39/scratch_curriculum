function setActive(buttons, activeBtn) { buttons.forEach(b => b.classList.toggle('active', b === activeBtn)); }
/* LAB 1: ĐÁ QUA SÔNG (khởi động) */
const RIVER_STONE_X = [10, 29, 48, 67, 86];   // tâm các hòn đá, % chiều rộng sân khấu
const RIVER_GAP_HALF = 9.5;                   // nửa khoảng cách giữa hai hòn đá liền nhau
const RIVER_OVERSHOOT = 8;                    // nhảy quá hòn cuối thì rơi ra phía ngoài
const RIVER_HOP_MS = 450;
const riverStage = document.getElementById('riverStage');
const riverTouchEl = document.getElementById('riverTouch');
const riverStepsEl = document.getElementById('riverSteps');
const riverFeedback = document.getElementById('riverFeedback');
const btnRiverNext = document.getElementById('btnRiverNext');
const btnRiverMid = document.getElementById('btnRiverMid');
const btnRiverFar = document.getElementById('btnRiverFar');
const btnRiverReset = document.getElementById('btnRiverReset');
const RIVER_LAST = RIVER_STONE_X.length - 1;
const RIVER_IDLE_MSG = 'Bấm "Nhảy sang hòn kế" để qua sông, rồi thử hai cách còn lại xem chuyện gì xảy ra!';
let riverIdx = 0, riverSteps = 0, riverOver = false, riverBusy = false, riverRunId = 0;
const riverStones = RIVER_STONE_X.map((x, i) => {
  const stone = document.createElement('div');
  stone.className = 'river-stone';
  stone.style.left = x + '%';
  stone.textContent = String(i + 1);
  riverStage.appendChild(stone);
  return stone;
});
const riverWave = document.createElement('div');
riverWave.className = 'river-water-wave';
riverStage.appendChild(riverWave);
const riverFlag = document.createElement('div');
riverFlag.className = 'river-flag';
riverFlag.style.left = RIVER_STONE_X[RIVER_LAST] + '%';
riverFlag.textContent = '🏁';
riverStage.appendChild(riverFlag);
const riverChar = document.createElement('div');
riverChar.className = 'river-char';
riverChar.innerHTML = '<span>🧒</span>';
riverStage.appendChild(riverChar);
const riverSplash = document.createElement('div');
riverSplash.className = 'river-splash';
riverSplash.textContent = '💦';
riverStage.appendChild(riverSplash);
function setRiverTouch(text, isOk) { riverTouchEl.className = isOk ? 'ok' : 'no'; riverTouchEl.textContent = text; }
function markRiverStone(idx) { riverStones.forEach((s, i) => s.classList.toggle('here', i === idx)); }
function syncRiverButtons() { [btnRiverNext, btnRiverMid, btnRiverFar].forEach(b => { b.disabled = riverBusy || riverOver; }); }
function resetRiver() {
  riverRunId++;
  riverIdx = 0; riverSteps = 0; riverOver = false; riverBusy = false;
  riverChar.classList.remove('hop', 'sink');
  riverChar.style.left = RIVER_STONE_X[0] + '%';
  riverStepsEl.textContent = '0';
  markRiverStone(0);
  setRiverTouch('✅ hòn số 1', true);
  riverFeedback.textContent = RIVER_IDLE_MSG;
  syncRiverButtons();
}
async function riverJump(targetX, landedIdx, onLand, failMsg) {
  const runId = ++riverRunId;
  riverBusy = true; syncRiverButtons();
  markRiverStone(-1);
  setRiverTouch('🌀 đang bay, chưa chạm đá', false);
  riverChar.classList.remove('hop'); void riverChar.offsetWidth; riverChar.classList.add('hop');
  riverChar.style.left = targetX + '%';
  await sleep(RIVER_HOP_MS);
  if (runId !== riverRunId) return;
  riverChar.classList.remove('hop');
  riverBusy = false;
  if (landedIdx !== null) {
    riverIdx = landedIdx; riverSteps++;
    riverStepsEl.textContent = String(riverSteps);
    markRiverStone(landedIdx);
    setRiverTouch('✅ hòn số ' + (landedIdx + 1), true);
    riverOver = landedIdx === RIVER_LAST;
    riverFeedback.innerHTML = onLand;
  } else {
    riverOver = true;
    riverSplash.style.left = targetX + '%';
    riverSplash.classList.remove('show'); void riverSplash.offsetWidth; riverSplash.classList.add('show');
    riverChar.classList.add('sink');
    setRiverTouch('❌ không chạm đá nào → rơi!', false);
    riverFeedback.innerHTML = failMsg;
  }
  syncRiverButtons();
}
btnRiverNext.addEventListener('click', e => {
  e.stopPropagation();
  const nextIdx = riverIdx + 1;
  const msg = nextIdx === RIVER_LAST
    ? '<span style="color:#15803d;">🎉 Qua sông an toàn! Mỗi bước nhảy đều <b>chạm đúng một hòn đá</b>.</span>'
    : '<span style="color:#15803d;">✅ Chạm hòn số ' + (nextIdx + 1) + ' → đứng vững. Cứ chạm đá thì đứng được!</span>';
  riverJump(RIVER_STONE_X[nextIdx], nextIdx, msg, '');
});
btnRiverMid.addEventListener('click', e => {
  e.stopPropagation();
  riverJump(RIVER_STONE_X[riverIdx] + RIVER_GAP_HALF, null, '', '<span style="color:#b91c1c;">💦 Tõm! Đứng giữa hai hòn đá là <b>không chạm đá nào</b> → rơi xuống nước. Máy tính cũng phải biết "đang chạm đá nào?".</span>');
});
btnRiverFar.addEventListener('click', e => {
  e.stopPropagation();
  const nextIdx = riverIdx + 1;
  const x = nextIdx >= RIVER_LAST ? RIVER_STONE_X[RIVER_LAST] + RIVER_OVERSHOOT : RIVER_STONE_X[nextIdx] + RIVER_GAP_HALF;
  riverJump(x, null, '', '<span style="color:#b91c1c;">💦 Nhảy quá tay! Bay qua hòn kế mà lúc tiếp đất <b>không chạm hòn nào</b> → rơi. Muốn đứng thì phải chạm đá.</span>');
});
btnRiverReset.addEventListener('click', e => { e.stopPropagation(); resetRiver(); });
resetRiver();
/* ===== BỆ ĐÁ: bộ máy mô phỏng đúng thứ tự khối lệnh Scratch ===== */
const PLAT = Object.freeze({
  CHAR_SIZE: 30, PLATFORM_H: 20,
  RUN_PX: 4, JUMP_VY: 12, GRAVITY: -1,
  VIEW_W: 480, VIEW_H: 240, VIEW_BOTTOM: -180, FALL_Y: -200, EDGE_X: 225,
  TICK_MS: 33, JUMP_PULSE_MS: 90, JUMP_RUN_MS: 700
});
const PLAT_KEYS = Object.freeze({ ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'jump', ' ': 'jump' });
function boxesTouch(x, y, p) {
  return Math.abs(x - p.x) < (PLAT.CHAR_SIZE + p.w) / 2 && Math.abs(y - p.y) < (PLAT.CHAR_SIZE + PLAT.PLATFORM_H) / 2;
}
/* Cách cũ (tuần trước): chỉ so tọa độ y với MỘT mặt đất. */
function stepOldGround(state, x, cfg) {
  const vyNext = state.vy + PLAT.GRAVITY;
  const yNext = state.y + vyNext;
  const onGround = yNext < cfg.oldGroundY;
  const y = onGround ? cfg.oldGroundY : yNext;
  const ghost = cfg.platforms.find(p => boxesTouch(x, y, p));
  return { x, y, vy: onGround ? 0 : vyNext, touchId: null, ghostId: ghost ? ghost.id : null, grounded: onGround, fell: false };
}
/* Một khung hình của vòng lặp "liên tục": đi ngang → kiểm tra chạm bệ → nhảy → thay đổi y. */
function platformStep(state, input, cfg) {
  const dx = (input.right ? PLAT.RUN_PX : 0) - (input.left ? PLAT.RUN_PX : 0);
  const x = Math.min(PLAT.EDGE_X, Math.max(-PLAT.EDGE_X, state.x + dx));
  if (cfg.oldGroundY !== null) return stepOldGround(state, x, cfg);
  const known = cfg.platforms.filter(p => cfg.knownIds.includes(p.id));
  const unknown = cfg.platforms.filter(p => !cfg.knownIds.includes(p.id));
  const hitAt = (list, y) => list.find(p => boxesTouch(x, y, p)) || null;
  let y = state.y;
  let vy = state.vy;
  const hit = hitAt(known, y);
  if (hit && (!cfg.guard || vy < 1)) vy = 0;
  else vy += PLAT.GRAVITY;
  if (input.jump && hitAt(known, y)) vy = PLAT.JUMP_VY;
  y += vy;
  const touching = hitAt(known, y);
  const ghost = hitAt(unknown, y);
  return {
    x, y, vy,
    touchId: touching ? touching.id : null,
    ghostId: ghost ? ghost.id : null,
    grounded: touching !== null && vy <= 0,
    fell: y < PLAT.FALL_Y
  };
}
function detectPlatEvents(prev, next, cfg) {
  const events = [];
  const arrived = next.grounded && !prev.grounded;
  const stuck = arrived && cfg.oldGroundY === null && !cfg.guard && prev.vy > 0;
  if (next.fell && !prev.fell) events.push('fell');
  if (stuck) events.push('stuck');
  else if (arrived) events.push('landed');
  if (prev.grounded && !next.grounded) events.push(next.vy > 0 ? 'jumped' : 'walkedOff');
  if (cfg.guard && next.touchId && next.vy > 0 && !(prev.touchId && prev.vy > 0)) events.push('passing');
  if (next.ghostId && !prev.ghostId) events.push('ghost');
  return events;
}
function createPlatformLab(opts) {
  const stage = document.getElementById(opts.stageId);
  const feedbackEl = document.getElementById(opts.feedbackId);
  const input = { left: false, right: false, jump: false };
  const pulseTokens = { left: 0, right: 0, jump: 0 };
  const platformEls = new Map();
  let cfg = { ...opts.config, platforms: opts.platforms };
  let state = { ...opts.start, vy: 0, ghostId: null, fell: false };
  let timer = null;

  const toLeft = x => ((x + PLAT.VIEW_W / 2) / PLAT.VIEW_W) * 100;
  const toBottom = y => ((y - PLAT.VIEW_BOTTOM) / PLAT.VIEW_H) * 100;
  const platformName = id => (opts.platforms.find(p => p.id === id) || {}).name || '';

  stage.innerHTML = '';
  if (opts.pit) {
    const pit = document.createElement('div');
    pit.className = 'plat-pit';
    pit.textContent = '🕳️ VỰC — rơi xuống đây là thua';
    stage.appendChild(pit);
  }
  const oldGroundEl = document.createElement('div');
  oldGroundEl.className = 'plat-old-ground';
  oldGroundEl.innerHTML = '<span>mặt đất cũ: tọa độ y &lt; -150</span>';
  stage.appendChild(oldGroundEl);
  opts.platforms.forEach(p => {
    const el = document.createElement('div');
    el.className = 'plat' + (p.ground ? ' ground' : '');
    el.style.left = toLeft(p.x) + '%';
    el.style.bottom = toBottom(p.y) + '%';
    el.style.width = (p.w / PLAT.VIEW_W) * 100 + '%';
    el.style.height = (PLAT.PLATFORM_H / PLAT.VIEW_H) * 100 + '%';
    el.textContent = p.name;
    stage.appendChild(el);
    platformEls.set(p.id, el);
  });
  const charEl = document.createElement('div');
  charEl.className = 'plat-char';
  charEl.style.width = (PLAT.CHAR_SIZE / PLAT.VIEW_W) * 100 + '%';
  charEl.style.height = (PLAT.CHAR_SIZE / PLAT.VIEW_H) * 100 + '%';
  charEl.textContent = opts.charEmoji || '🐱';
  stage.appendChild(charEl);
  const hudEl = document.createElement('div');
  hudEl.className = 'plat-hud';
  stage.appendChild(hudEl);

  function say(html) { feedbackEl.innerHTML = html; }

  function render() {
    charEl.style.left = toLeft(state.x) + '%';
    charEl.style.bottom = toBottom(state.y) + '%';
    platformEls.forEach((el, id) => {
      el.classList.toggle('touch', state.touchId === id);
      el.classList.toggle('ghost', state.ghostId === id);
    });
    if (cfg.oldGroundY !== null) {
      oldGroundEl.style.display = 'block';
      oldGroundEl.style.bottom = toBottom(cfg.oldGroundY - PLAT.CHAR_SIZE / 2) + '%';
    } else {
      oldGroundEl.style.display = 'none';
    }
    const touchHtml = cfg.oldGroundY !== null
      ? '<b class="no">không hỏi</b>'
      : state.touchId ? '<b class="ok">✅ ' + platformName(state.touchId) + '</b>' : '<b class="no">❌ không</b>';
    hudEl.innerHTML = 'y: <b>' + Math.round(state.y) + '</b> · vy: <b>' + state.vy + '</b> · đang chạm bệ? ' + touchHtml;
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
    state = { ...opts.start, vy: 0, ghostId: null, fell: false };
    if (opts.onReset) opts.onReset();
    render();
    say(opts.idleMessage);
  }
  function setConfig(patch) { cfg = { ...cfg, ...patch }; }

  function bindControls(root) {
    root.querySelectorAll('[data-hold]').forEach(btn => {
      const key = btn.dataset.hold;
      btn.addEventListener('pointerdown', e => { e.stopPropagation(); input[key] = true; kick(); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(type => btn.addEventListener(type, () => { input[key] = false; }));
      btn.addEventListener('click', e => e.stopPropagation());
    });
    root.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('pointerdown', e => { e.stopPropagation(); pulse('jump', PLAT.JUMP_PULSE_MS); });
      btn.addEventListener('click', e => e.stopPropagation());
    });
    root.querySelectorAll('[data-jump-run]').forEach(btn => {
      btn.addEventListener('pointerdown', e => {
        e.stopPropagation();
        pulse('jump', PLAT.JUMP_PULSE_MS);
        pulse(btn.dataset.jumpRun, PLAT.JUMP_RUN_MS);
      });
      btn.addEventListener('click', e => e.stopPropagation());
    });
  }

  stage.setAttribute('tabindex', '0');
  stage.addEventListener('keydown', e => {
    if (e.key === 'Escape') { stage.blur(); return; }
    const key = PLAT_KEYS[e.key];
    if (!key) return;
    e.preventDefault(); e.stopPropagation();
    if (!input[key]) { input[key] = true; kick(); }
  });
  stage.addEventListener('keyup', e => {
    const key = PLAT_KEYS[e.key];
    if (!key) return;
    e.stopPropagation();
    input[key] = false;
  });
  stage.addEventListener('blur', releaseAll);

  render();
  say(opts.idleMessage);
  return { reset, setConfig, kick, bindControls, getState: () => state, getConfig: () => cfg };
}
/* LAB 2 (Demo 1): đứng vững trên MỘT bệ — "đang chạm bệ?" vs "chỉ so y với mặt đất cũ" */
const BEDROCK_IDLE = 'Chọn một cách, rồi xem nhân vật rơi xuống bệ. Thử thêm: bước ra khỏi mép bệ!';
const labB = createPlatformLab({
  stageId: 'platStageB', feedbackId: 'platFeedbackB', pit: true, charEmoji: '🐱',
  platforms: [{ id: 'be', name: 'bệ', x: 0, y: -100, w: 200 }],
  start: { x: 0, y: -10, touchId: null, grounded: false },
  config: { knownIds: ['be'], guard: false, oldGroundY: null },
  idleMessage: BEDROCK_IDLE,
  onEvents(events, { say, cfg }) {
    if (events.includes('ghost')) say('<span style="color:#b91c1c;">👻 Nhân vật đang chui xuyên qua bệ (viền đỏ) — máy tính đâu có hỏi "đang chạm bệ?".</span>');
    else if (events.includes('landed')) say(cfg.oldGroundY !== null
      ? '<span style="color:#b91c1c;">⚠️ Rơi xuyên bệ rồi nằm ở "mặt đất cũ"! Cách cũ chỉ so tọa độ y với MỘT con số nên không biết bệ ở đâu.</span>'
      : '<span style="color:#15803d;">✅ Đứng vững trên bệ! <b>đang chạm bệ?</b> = ✅ nên <b>vy</b> được đặt về 0.</span>');
    else if (events.includes('walkedOff')) say('🍂 Ra khỏi mép bệ: <b>đang chạm bệ?</b> = ❌ → vy giảm 1 mỗi khung hình → rơi nhanh dần!');
    else if (events.includes('fell')) say('<span style="color:#b91c1c;">🕳️ Rơi xuống vực! Bấm 🔄 Thả lại để chơi tiếp.</span>');
  }
});
const BEDROCK_MODES = Object.freeze({
  touch: { knownIds: ['be'], oldGroundY: null },
  old: { knownIds: [], oldGroundY: -150 }
});
const labBRoot = document.getElementById('labB');
const btnBTouch = document.getElementById('btnBTouch');
const btnBOld = document.getElementById('btnBOld');
let labBMode = 'touch';
function dropB(mode) {
  labBMode = mode;
  labB.setConfig(BEDROCK_MODES[mode]);
  labB.reset();
  setActive([btnBTouch, btnBOld], mode === 'touch' ? btnBTouch : btnBOld);
  btnBOld.classList.toggle('bug-on', mode === 'old');
  btnBOld.classList.remove('active');
  labB.kick();
}
btnBTouch.addEventListener('click', e => { e.stopPropagation(); dropB('touch'); });
btnBOld.addEventListener('click', e => { e.stopPropagation(); dropB('old'); });
document.getElementById('btnBReset').addEventListener('click', e => { e.stopPropagation(); dropB(labBMode); });
labB.bindControls(labBRoot);
/* LAB 3 (Demo 2): nhảy giữa hai bệ — có "hoặc <đang chạm bệ2?>" vs quên bệ2 */
let labCSawGhost = false;
const labC = createPlatformLab({
  stageId: 'platStageC', feedbackId: 'platFeedbackC', pit: true, charEmoji: '🐱',
  platforms: [
    { id: 'be1', name: 'bệ1', x: -135, y: -120, w: 130 },
    { id: 'be2', name: 'bệ2', x: 70, y: -70, w: 140 }
  ],
  start: { x: -150, y: -96, touchId: 'be1', grounded: true },
  config: { knownIds: ['be1', 'be2'], guard: true, oldGroundY: null },
  idleMessage: 'Giữ ▶ để chạy tới mép bệ1, thả ra rồi bấm 🦘▶ để nhảy sang bệ2. Canh đúng mép nhé!',
  onReset() { labCSawGhost = false; },
  onEvents(events, { say, state }) {
    if (events.includes('ghost')) { labCSawGhost = true; say('<span style="color:#b91c1c;">👻 Nhân vật đang chui qua bệ2 (viền đỏ)! Khối <code>nếu</code> chỉ hỏi bệ1, không hề biết bệ2 tồn tại.</span>'); }
    else if (events.includes('landed')) say(state.touchId === 'be2'
      ? '<span style="color:#15803d;">🎉 Đáp xuống bệ2! <b>đang chạm bệ2?</b> = ✅ → đứng vững. Qua được khoảng trống rồi!</span>'
      : '<span style="color:#15803d;">✅ Đứng trên bệ1.</span>');
    else if (events.includes('fell')) say(labCSawGhost
      ? '<span style="color:#b91c1c;">🐞 Chui xuyên bệ2 rồi rơi mất! Thiếu <code>hoặc &lt;đang chạm bệ2?&gt;</code>. Bấm 🔄 Làm lại.</span>'
      : '<span style="color:#b91c1c;">🕳️ Rơi xuống khoảng trống! Chưa tới mép hoặc nhảy hơi sớm — bấm 🔄 Làm lại.</span>');
    else if (events.includes('jumped')) say('🦘 Bật nhảy! <b>vy</b> = 12 rồi giảm 1 mỗi khung hình.');
    else if (events.includes('walkedOff')) say('🍂 Hết bệ: không chạm bệ nào → vy giảm dần → rơi!');
  }
});
const btnCBoth = document.getElementById('btnCBoth');
const btnCOnly1 = document.getElementById('btnCOnly1');
function chooseC(knowsBe2) {
  labC.setConfig({ knownIds: knowsBe2 ? ['be1', 'be2'] : ['be1'] });
  labC.reset();
  btnCBoth.classList.toggle('active', knowsBe2);
  btnCOnly1.classList.toggle('bug-on', !knowsBe2);
}
btnCBoth.addEventListener('click', e => { e.stopPropagation(); chooseC(true); });
btnCOnly1.addEventListener('click', e => { e.stopPropagation(); chooseC(false); });
document.getElementById('btnCReset').addEventListener('click', e => { e.stopPropagation(); labC.reset(); });
labC.bindControls(document.getElementById('labC'));
btnCBoth.classList.add('active');
/* LAB 4 (Demo 3): "dính trần" — có / không có điều kiện vy < 1 */
const labD = createPlatformLab({
  stageId: 'platStageD', feedbackId: 'platFeedbackD', pit: false, charEmoji: '🐱',
  platforms: [
    { id: 'dat', name: 'mặt đất', x: 0, y: -170, w: 480, ground: true },
    { id: 'be', name: 'bệ', x: 0, y: -105, w: 170 }
  ],
  start: { x: 0, y: -146, touchId: 'dat', grounded: true },
  config: { knownIds: ['dat', 'be'], guard: false, oldGroundY: null },
  idleMessage: 'Bấm ⬆️ Nhảy từ dưới bệ lên (đang CHƯA có điều kiện vy &lt; 1) và xem chuyện gì xảy ra!',
  onEvents(events, { say, state }) {
    if (events.includes('stuck')) say('<span style="color:#b91c1c;">🐞 Dính trần! Đầu chạm bệ → <b>đang chạm bệ?</b> = ✅ → vy bị đặt về 0 → lơ lửng mãi. Bấm ◀ hoặc ▶ để thoát ra.</span>');
    else if (events.includes('landed')) say(state.touchId === 'be'
      ? '<span style="color:#15803d;">✅ Tới đỉnh nhảy (vy = 0) mới "dừng" → nhân vật đáp lên mặt bệ!</span>'
      : '🛬 Đứng lại trên mặt đất.');
    else if (events.includes('passing')) say('👻 Đang chui lên qua bệ: <b>vy &gt; 0</b> nên khối "đặt vy thành 0" chưa được chạy. Cứ bay tiếp!');
    else if (events.includes('jumped')) say('🦘 Bật nhảy lên!');
    else if (events.includes('walkedOff')) say('🍂 Thoát khỏi bệ → rơi tiếp xuống mặt đất.');
  }
});
const btnDGuard = document.getElementById('btnDGuard');
const btnDNoGuard = document.getElementById('btnDNoGuard');
function chooseD(hasGuard) {
  labD.setConfig({ guard: hasGuard });
  labD.reset();
  btnDGuard.classList.toggle('active', hasGuard);
  btnDNoGuard.classList.toggle('bug-on', !hasGuard);
}
btnDGuard.addEventListener('click', e => { e.stopPropagation(); chooseD(true); });
btnDNoGuard.addEventListener('click', e => { e.stopPropagation(); chooseD(false); });
document.getElementById('btnDReset').addEventListener('click', e => { e.stopPropagation(); labD.reset(); });
labD.bindControls(document.getElementById('labD'));
btnDNoGuard.classList.add('bug-on');
