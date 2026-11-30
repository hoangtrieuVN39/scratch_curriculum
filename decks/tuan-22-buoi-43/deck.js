/* ===== Hằng số & tiện ích dùng chung ===== */
const LAB_FRAME_MS = 33;          // 1 "khung hình" mô phỏng (Scratch thật ~33ms)
const isActive = id => document.getElementById(id).classList.contains('active');
const escapeHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ok = t => `<span style="color:#15803d;">${t}</span>`;
const bad = t => `<span style="color:#dc2626;">${t}</span>`;
function markActive(buttons, activeBtn) { buttons.forEach(b => b.classList.toggle('active', b === activeBtn)); }
function shakeStage(stage) { stage.classList.remove('shake-it'); void stage.offsetWidth; stage.classList.add('shake-it'); }
/* ===== Tiện ích hiển thị điều kiện ===== */
const TXT_TRUE = 'ĐÚNG', TXT_FALSE = 'SAI';
const valTag = v => `<span class="cmp-val ${v ? 't' : 'f'}">${v ? TXT_TRUE : TXT_FALSE}</span>`;
const condRow = (html, value, cls) => `<div class="cmp-row ${cls || ''}"><span>${html}</span>${valTag(value)}</div>`;
const boolSense = t => `<span class="bool sense">${t}</span>`;
const boolOp = t => `<span class="bool op">${t}</span>`;
const rep = t => `<span class="rep">${t}</span>`;
const arg = t => `<span class="block-arg">${t}</span>`;
function showStageBubble(el, text, cls) {
  el.textContent = text;
  el.className = `stage-bubble show ${cls || ''}`;
}
function hideStageBubble(el) { el.className = 'stage-bubble'; }
/* ===== LAB 0 (Slide 2): CỬA THẦN KỲ ===== */
const DOOR_COMBOS = 4;
const door = { key: false, star: false, rule: 'and' };
const doorTried = { and: new Map(), or: new Map() };
const doorEls = { code: document.getElementById('doorCode'), key: document.getElementById('doorKey'), star: document.getElementById('doorStar'), icon: document.getElementById('doorIcon'), status: document.getElementById('doorStatus'), feedback: document.getElementById('doorFeedback') };
const btnRuleAnd = document.getElementById('btnRuleAnd');
const btnRuleOr = document.getElementById('btnRuleOr');
const btnSwKey = document.getElementById('btnSwKey');
const btnSwStar = document.getElementById('btnSwStar');
const doorWord = () => (door.rule === 'and' ? 'và' : 'hoặc');
const doorOpens = () => (door.rule === 'and' ? door.key && door.star : door.key || door.star);
function renderDoor() {
  doorEls.code.innerHTML = `<span class="block control">nếu ${boolOp(`${boolSense('có chìa khóa?')} ${doorWord()} ${boolSense('đủ 3 sao?')}`)} thì mở cửa</span>`;
  doorEls.key.classList.toggle('on', door.key);
  doorEls.star.classList.toggle('on', door.star);
  btnSwKey.textContent = `🔑 Có chìa khóa: ${door.key ? 'BẬT' : 'TẮT'}`;
  btnSwStar.textContent = `⭐ Đủ 3 sao: ${door.star ? 'BẬT' : 'TẮT'}`;
  btnSwKey.classList.toggle('active', door.key);
  btnSwStar.classList.toggle('active', door.star);
  markActive([btnRuleAnd, btnRuleOr], door.rule === 'and' ? btnRuleAnd : btnRuleOr);
  doorEls.icon.textContent = '🚪';
  doorEls.icon.className = 'door-icon';
  doorEls.status.textContent = 'Cả lớp đoán: mở hay đóng?';
  doorEls.status.className = 'door-status';
}
function tryDoor() {
  const opens = doorOpens();
  const tried = doorTried[door.rule];
  tried.set(`${door.key}-${door.star}`, opens);
  const openCount = [...tried.values()].filter(Boolean).length;
  doorEls.icon.textContent = opens ? '🔓' : '🔒';
  doorEls.icon.className = `door-icon ${opens ? 'open' : 'locked'}`;
  doorEls.status.textContent = opens ? 'Cửa MỞ! 🎉' : 'Cửa vẫn ĐÓNG';
  doorEls.status.className = `door-status ${opens ? 'ok' : 'no'}`;
  const k = door.key ? '✅' : '❌', s = door.star ? '✅' : '❌';
  const why = door.rule === 'and'
    ? (opens ? 'VÀ: cả hai đều đúng nên cửa mở.' : 'VÀ cần CẢ HAI đều đúng — thiếu một là đóng.')
    : (opens ? 'HOẶC: có ít nhất một cái đúng là đủ.' : 'HOẶC: cả hai đều sai nên cửa đóng.');
  const progress = `Luật ${door.rule === 'and' ? 'VÀ' : 'HOẶC'}: đã thử ${tried.size}/${DOOR_COMBOS} kiểu, cửa mở ${openCount} lần.`;
  const msg = `🔑 ${k} ⭐ ${s} → ${why}<br>${progress}`;
  doorEls.feedback.innerHTML = opens ? ok(msg) : bad(msg);
}
btnSwKey.addEventListener('click', e => { e.stopPropagation(); door.key = !door.key; renderDoor(); doorEls.feedback.textContent = 'Cả lớp đoán xem cửa có mở không?'; });
btnSwStar.addEventListener('click', e => { e.stopPropagation(); door.star = !door.star; renderDoor(); doorEls.feedback.textContent = 'Cả lớp đoán xem cửa có mở không?'; });
btnRuleAnd.addEventListener('click', e => { e.stopPropagation(); door.rule = 'and'; renderDoor(); doorEls.feedback.textContent = 'Luật VÀ: cửa mở khi có chìa khóa VÀ đủ 3 sao.'; });
btnRuleOr.addEventListener('click', e => { e.stopPropagation(); door.rule = 'or'; renderDoor(); doorEls.feedback.textContent = 'Luật HOẶC: cửa mở khi có chìa khóa HOẶC đủ 3 sao.'; });
document.getElementById('btnDoorTry').addEventListener('click', e => { e.stopPropagation(); tryDoor(); });
renderDoor();
/* ===== LAB 1 (Slide 3): BẢNG LẬT VÀ / HOẶC ===== */
const TT_ROWS = [[true, true], [true, false], [false, true], [false, false]];
const TT_OPS = { and: (a, b) => a && b, or: (a, b) => a || b };
const TT_TOTAL = TT_ROWS.length * Object.keys(TT_OPS).length;
const ttBody = document.getElementById('ttBody');
const ttFeedback = document.getElementById('ttFeedback');
const mark = v => (v ? '✅' : '❌');
function renderTruth() {
  ttBody.innerHTML = TT_ROWS.map(([a, b], r) =>
    `<tr><td>${mark(a)}</td><td>${mark(b)}</td>` +
    Object.keys(TT_OPS).map(op => `<td><button class="tt-cell" data-row="${r}" data-op="${op}">❓</button></td>`).join('') +
    '</tr>'
  ).join('');
  ttBody.querySelectorAll('.tt-cell').forEach(cell => cell.addEventListener('click', e => { e.stopPropagation(); flipCell(cell); }));
}
function flipCell(cell) {
  if (cell.dataset.done) return;
  const [a, b] = TT_ROWS[Number(cell.dataset.row)];
  const op = cell.dataset.op;
  const v = TT_OPS[op](a, b);
  cell.dataset.done = '1';
  cell.textContent = mark(v);
  cell.classList.add(v ? 't' : 'f');
  const flipped = ttBody.querySelectorAll('.tt-cell[data-done]').length;
  if (flipped === TT_TOTAL) {
    ttFeedback.innerHTML = ok('🎉 Nhìn cột: <b>và</b> chỉ ✅ đúng <b>1 lần</b> (khi cả hai ✅). <b>hoặc</b> chỉ ❌ sai <b>1 lần</b> (khi cả hai ❌)!');
    return;
  }
  const word = op === 'and' ? 'và' : 'hoặc';
  const reason = op === 'and'
    ? (v ? 'cả hai đều đúng' : 'có ít nhất một cái sai')
    : (v ? 'có ít nhất một cái đúng' : 'cả hai đều sai');
  ttFeedback.innerHTML = `${mark(a)} ${word} ${mark(b)} → <b>${v ? TXT_TRUE : TXT_FALSE}</b> vì ${reason}. (Đã lật ${flipped}/${TT_TOTAL})`;
}
document.getElementById('btnTtReset').addEventListener('click', e => { e.stopPropagation(); renderTruth(); ttFeedback.textContent = 'Cả lớp đoán từng ô ❓ rồi bấm để lật!'; });
renderTruth();
/* ===== LAB 2 (Slide 4): NHẶT SAO — khối và ===== */
const STAR_WALK_MS = 520, LIFE_MIN = 0, LIFE_MAX = 3, LIFE_START = 3;
const STAR_POS = { catStart: 14, catAtStar: 66, star: 74 };
const starEls = { life: document.getElementById('lifeNum'), score: document.getElementById('starScore'), cat: document.getElementById('starCat'), star: document.getElementById('starStar'), bubble: document.getElementById('starBubble'), rows: document.getElementById('starRows'), feedback: document.getElementById('starFeedback') };
const btnStarRun = document.getElementById('btnStarRun');
const btnStarBug = document.getElementById('btnStarBug');
let starLife = LIFE_START, starScore = 0, starBug = false, starRunId = 0;
const starCondition = touching => (starBug ? touching : touching && starLife > 0);
function renderStarRows(touching) {
  const lifeOk = starLife > 0;
  const finalHtml = starBug
    ? '🐞 Chỉ cần chạm sao → được cộng điểm?'
    : '🤝 Cả hai cùng đúng (và) → được cộng điểm?';
  starEls.rows.innerHTML =
    condRow(boolSense(`đang chạm ${arg('NgoiSao')}?`), touching) +
    condRow(boolOp(`${rep('mạng')} &gt; ${arg('0')}`) + (starBug ? ' (bị bỏ quên)' : ''), lifeOk) +
    condRow(finalHtml, starCondition(touching), 'match');
}
function resetStarStage() {
  starRunId++;
  starEls.cat.textContent = starLife > 0 ? '🐱' : '👻';
  starEls.cat.style.left = STAR_POS.catStart + '%';
  starEls.star.classList.remove('gone');
  hideStageBubble(starEls.bubble);
  btnStarRun.disabled = false;
  renderStarRows(false);
}
function stepLife(delta) {
  starLife = Math.min(LIFE_MAX, Math.max(LIFE_MIN, starLife + delta));
  starEls.life.textContent = String(starLife);
  resetStarStage();
  starEls.feedback.textContent = starLife > 0 ? `Còn ${starLife} mạng. Bấm "Cho Mèo chạm sao"!` : 'Hết mạng (mạng = 0) rồi! Chạm sao có được điểm không?';
}
async function runStar() {
  resetStarStage();
  const runId = starRunId;
  btnStarRun.disabled = true;
  await sleep(60);
  starEls.cat.style.left = STAR_POS.catAtStar + '%';
  await sleep(STAR_WALK_MS);
  if (runId !== starRunId) return;
  const collects = starCondition(true);
  renderStarRows(true);
  if (collects) {
    starScore++;
    starEls.score.textContent = String(starScore);
    starEls.star.classList.add('gone');
    showStageBubble(starEls.bubble, '+1 điểm ⭐', starLife > 0 ? 'ok' : 'no');
  } else {
    showStageBubble(starEls.bubble, 'Hết mạng — không được điểm', 'no');
  }
  btnStarRun.disabled = false;
  if (starLife > 0) starEls.feedback.innerHTML = ok('✅ Chạm sao <b>đúng</b>, mạng &gt; 0 <b>đúng</b> → cả hai đúng nên "và" đúng: +1 điểm.');
  else if (!collects) starEls.feedback.innerHTML = ok('✅ Chạm sao đúng nhưng mạng &gt; 0 <b>sai</b> → "và" sai: hết mạng thì không ăn điểm. Đúng luật!');
  else starEls.feedback.innerHTML = bad('🐞 Thiếu "và mạng &gt; 0" nên con ma 👻 hết mạng vẫn nhặt sao, vẫn được điểm. Luật game bị phá!');
}
btnStarRun.addEventListener('click', e => { e.stopPropagation(); runStar(); });
document.getElementById('btnLifeDown').addEventListener('click', e => { e.stopPropagation(); stepLife(-1); });
document.getElementById('btnLifeUp').addEventListener('click', e => { e.stopPropagation(); stepLife(1); });
btnStarBug.addEventListener('click', e => {
  e.stopPropagation();
  starBug = !starBug;
  btnStarBug.innerHTML = `🐞 Thiếu "và mạng &gt; 0": ${starBug ? 'BẬT' : 'TẮT'}`;
  btnStarBug.classList.toggle('bug-on', starBug);
  resetStarStage();
  starEls.feedback.textContent = starBug ? 'Lỗi đang BẬT: đặt mạng = 0 rồi cho Mèo chạm sao!' : 'Đã sửa: code có lại "và mạng > 0".';
});
resetStarStage();
/* ===== LAB 3 (Slide 5): HAI BỘ PHÍM — khối hoặc ===== */
const KEYS_HOLD_FRAMES = 30, KEYS_STEP = 5, KEYS_X_START = -150, KEYS_X_MAX = 200;
const KEYS_STAGE_HALF = 240, KEYS_STAGE_SPREAD = 44;
const KEYS_LABEL = { right: 'mũi tên phải', d: 'phím d', both: 'mũi tên phải + d' };
const keysEls = { code: document.getElementById('keysCode'), bot: document.getElementById('keysBot'), bubble: document.getElementById('keysBubble'), x: document.getElementById('keysX'), held: document.getElementById('keysHeld'), feedback: document.getElementById('keysFeedback') };
const btnKeysOr = document.getElementById('btnKeysOr');
const btnKeysAnd = document.getElementById('btnKeysAnd');
const keysBtns = [...document.querySelectorAll('#labKeys [data-keys]')];
let keysMode = 'or', keysX = KEYS_X_START, keysRunId = 0;
function renderKeysCode() {
  const word = keysMode === 'or' ? 'hoặc' : 'và';
  keysEls.code.innerHTML = `<span class="block control">nếu ${boolOp(`${boolSense(`phím ${arg('mũi tên phải')} được bấm?`)} ${word} ${boolSense(`phím ${arg('d')} được bấm?`)}`)} thì thay đổi x ${KEYS_STEP}</span>`;
  markActive([btnKeysOr, btnKeysAnd], keysMode === 'or' ? btnKeysOr : btnKeysAnd);
}
function placeBot() {
  keysEls.x.textContent = String(keysX);
  keysEls.bot.style.left = (50 + (keysX / KEYS_STAGE_HALF) * KEYS_STAGE_SPREAD) + '%';
}
function resetKeys() {
  keysRunId++;
  keysX = KEYS_X_START;
  keysEls.held.textContent = '—';
  keysBtns.forEach(b => { b.disabled = false; });
  markActive(keysBtns, null);
  hideStageBubble(keysEls.bubble);
  placeBot();
}
async function runKeys(btn) {
  keysRunId++;
  const runId = keysRunId;
  const which = btn.dataset.keys;
  const right = which === 'right' || which === 'both';
  const d = which === 'd' || which === 'both';
  const moves = keysMode === 'or' ? right || d : right && d;
  keysBtns.forEach(b => { b.disabled = true; });
  markActive(keysBtns, btn);
  keysEls.held.textContent = KEYS_LABEL[which];
  hideStageBubble(keysEls.bubble);
  const xBefore = keysX;
  for (let f = 0; f < KEYS_HOLD_FRAMES; f++) {
    await sleep(LAB_FRAME_MS);
    if (runId !== keysRunId) return;
    if (moves) keysX = Math.min(KEYS_X_MAX, keysX + KEYS_STEP);
    placeBot();
  }
  keysBtns.forEach(b => { b.disabled = false; });
  markActive(keysBtns, null);
  keysEls.held.textContent = '—';
  const word = keysMode === 'or' ? 'hoặc' : 'và';
  if (moves && keysX === xBefore) {
    showStageBubble(keysEls.bubble, 'Chạm mép rồi!', 'ok');
    keysEls.feedback.innerHTML = ok('Robot đã tới mép phải. Bấm "🔄 Đưa Robot về chỗ cũ" rồi thử tiếp!');
  } else if (moves) {
    showStageBubble(keysEls.bubble, `x +${keysX - xBefore}`, 'ok');
    keysEls.feedback.innerHTML = ok(`✅ Giữ ${KEYS_LABEL[which]} → điều kiện "${word}" <b>đúng</b> → Robot chạy sang phải.`);
  } else {
    showStageBubble(keysEls.bubble, 'Đứng im…', 'no');
    keysEls.feedback.innerHTML = bad(`🐞 Chỉ giữ ${KEYS_LABEL[which]} nên một ô sai → "và" <b>sai</b> → Robot đứng im! Muốn bấm một phím là chạy thì dùng "hoặc".`);
  }
}
keysBtns.forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); runKeys(btn); }));
btnKeysOr.addEventListener('click', e => { e.stopPropagation(); keysMode = 'or'; renderKeysCode(); resetKeys(); keysEls.feedback.textContent = 'Code dùng "hoặc": thử giữ từng phím một.'; });
btnKeysAnd.addEventListener('click', e => { e.stopPropagation(); keysMode = 'and'; renderKeysCode(); resetKeys(); keysEls.feedback.textContent = 'Code dùng "và": thử giữ mũi tên phải hoặc phím d xem sao!'; });
document.getElementById('btnKeysReset').addEventListener('click', e => { e.stopPropagation(); resetKeys(); keysEls.feedback.textContent = 'Robot đã về x = -150.'; });
renderKeysCode();
resetKeys();
/* ===== LAB 4 (Slide 6): MÁY BÁN VÉ — khoảng giá trị & không ===== */
const AGE_MIN = 0, AGE_MAX = 15, AGE_START = 5, AGE_FROM = 7, AGE_TO = 10;
const ageCmp = (op, n) => boolOp(`${rep('tuổi')} ${op} ${arg(n)}`);
const AGE_RULES = [
  { html: `${ageCmp('&gt;', AGE_FROM - 1)} và ${ageCmp('&lt;', AGE_TO + 1)}`, test: t => t > AGE_FROM - 1 && t < AGE_TO + 1, name: 'dùng "và"' },
  { html: `${ageCmp('&gt;', AGE_FROM - 1)} hoặc ${ageCmp('&lt;', AGE_TO + 1)}`, test: t => t > AGE_FROM - 1 || t < AGE_TO + 1, name: 'dùng "hoặc"', why: 'số nào cũng lớn hơn 6 hoặc nhỏ hơn 11 nên khối này <b>luôn đúng</b>' },
  { html: `không ${ageCmp('&lt;', AGE_FROM)}`, test: t => !(t < AGE_FROM), name: 'chỉ dùng "không"', why: 'nó chỉ có nghĩa "từ 7 trở lên", <b>không chặn</b> phía trên 10' }
];
const ageEls = { num: document.getElementById('ageNum'), goal: document.getElementById('ageGoal'), rows: document.getElementById('ageRows'), feedback: document.getElementById('ageFeedback') };
let ageValue = AGE_START;
function renderAge() {
  const should = ageValue >= AGE_FROM && ageValue <= AGE_TO;
  ageEls.num.textContent = String(ageValue);
  ageEls.goal.innerHTML = `Luật: "Vé thiếu nhi cho tuổi từ ${AGE_FROM} đến ${AGE_TO}" → tuổi ${ageValue}: <b>${should ? 'ĐƯỢC vé' : 'KHÔNG được vé'}</b>`;
  ageEls.rows.innerHTML = AGE_RULES.map(r => condRow(boolOp(r.html), r.test(ageValue), r.test(ageValue) === should ? 'match' : 'miss')).join('');
  const wrong = AGE_RULES.filter(r => r.test(ageValue) !== should);
  if (wrong.length === 0) {
    ageEls.feedback.innerHTML = ok(`Với tuổi ${ageValue}, cả 3 khối đều khớp luật. Thử tuổi <b>3</b> và <b>12</b> xem!`);
    return;
  }
  ageEls.feedback.innerHTML = bad(`⚠️ Tuổi ${ageValue}: khối ${wrong.map(r => `${r.name} sai vì ${r.why}`).join('; khối ')}. Chỉ khối dùng <b>"và"</b> luôn khớp!`);
}
function stepAge(delta) { ageValue = Math.min(AGE_MAX, Math.max(AGE_MIN, ageValue + delta)); renderAge(); }
document.getElementById('btnAgeDown').addEventListener('click', e => { e.stopPropagation(); stepAge(-1); });
document.getElementById('btnAgeUp').addEventListener('click', e => { e.stopPropagation(); stepAge(1); });
renderAge();
ageEls.feedback.textContent = 'Bấm − / + để đổi tuổi. Khối nào luôn khớp luật "từ 7 đến 10"?';
/* ===== LAB 5 (Slide 8): CÁNH CỔNG — TH1 ===== */
const KEY_WALK_MS = 560;
const KEY_POS = { key: 10, heroAtKey: 16, heroStart: 46, heroAtGate: 78, pushBack: 64, through: 95 };
const keyEls = { code: document.getElementById('keyCode'), key: document.getElementById('keyKey'), hero: document.getElementById('keyHero'), gate: document.getElementById('keyGate'), lock: document.getElementById('keyLock'), bubble: document.getElementById('keyBubble'), has: document.getElementById('keyHas'), touch: document.getElementById('keyTouch'), gateState: document.getElementById('keyGateState'), feedback: document.getElementById('keyFeedback') };
const btnKeyBug = document.getElementById('btnKeyBug');
const keyBtns = ['btnKeyPick', 'btnKeyGo', 'btnKeyFlag'].map(id => document.getElementById(id));
const keyState = { has: 0, keyShown: true, gateOpen: false, touching: false, bug: false };
let keyRunId = 0;
const keyGateCondition = () => (keyState.bug ? keyState.touching || keyState.has === 1 : keyState.touching && keyState.has === 1);
function renderKeyCode() {
  const word = keyState.bug ? 'hoặc' : 'và';
  keyEls.code.innerHTML = `<span class="block control">nếu ${boolOp(`${boolSense(`đang chạm ${arg('Cong')}?`)} ${word} ${boolOp(`${rep('có chìa')} = ${arg('1')}`)}`)} thì phát tin mở cổng</span>`;
}
function renderKeyHud() {
  keyEls.has.textContent = String(keyState.has);
  keyEls.has.className = keyState.has === 1 ? 'yes' : '';
  keyEls.touch.textContent = keyState.touching ? 'đúng' : 'sai';
  keyEls.gateState.textContent = keyState.gateOpen ? 'mở' : 'đóng';
  keyEls.gateState.className = keyState.gateOpen ? 'yes' : 'no';
  keyEls.key.classList.toggle('gone', !keyState.keyShown);
  keyEls.gate.classList.toggle('gone', keyState.gateOpen);
}
function setKeyBusy(busy) { keyBtns.forEach(b => { b.disabled = busy; }); }
function openGate() { keyState.gateOpen = true; renderKeyHud(); }
function greenFlagKey() {
  keyRunId++;
  Object.assign(keyState, { has: 0, keyShown: true, gateOpen: false, touching: false });
  keyEls.hero.style.left = KEY_POS.heroStart + '%';
  hideStageBubble(keyEls.bubble);
  setKeyBusy(false);
  renderKeyHud();
}
async function walkHero(pos) {
  const runId = keyRunId;
  keyState.touching = false;
  renderKeyHud();
  keyEls.hero.style.left = pos + '%';
  await sleep(KEY_WALK_MS);
  return runId === keyRunId;
}
async function pickKey() {
  setKeyBusy(true);
  hideStageBubble(keyEls.bubble);
  if (!(await walkHero(KEY_POS.heroAtKey))) return;
  if (!keyState.keyShown) {
    showStageBubble(keyEls.bubble, 'Chìa đã nhặt rồi!', 'ok');
    keyEls.feedback.textContent = 'Chìa khóa đã ẩn từ trước, có chìa vẫn = 1.';
    setKeyBusy(false);
    return;
  }
  Object.assign(keyState, { has: 1, keyShown: false });
  renderKeyHud();
  showStageBubble(keyEls.bubble, 'Nhặt được chìa! 🔑', 'ok');
  if (keyGateCondition() && !keyState.gateOpen) {
    openGate();
    keyEls.feedback.innerHTML = bad('🐞 "hoặc": có chìa = 1 là đủ đúng → cổng <b>tự mở</b> dù em đang đứng tận đầu bên kia, chưa hề chạm cổng!');
  } else {
    keyEls.feedback.innerHTML = ok('✅ <code>có chìa</code> = 1. Chưa chạm cổng nên "và" vẫn sai → cổng còn đóng. Giờ bấm "🚪 Đi tới cổng"!');
  }
  setKeyBusy(false);
}
async function goToGate() {
  setKeyBusy(true);
  hideStageBubble(keyEls.bubble);
  if (keyState.gateOpen) {
    if (!(await walkHero(KEY_POS.through))) return;
    showStageBubble(keyEls.bubble, 'Qua cổng rồi! 🎉', 'ok');
    keyEls.feedback.innerHTML = keyState.has === 1 ? ok('🎉 Cổng đã mở, em đi qua. Bấm 🏳️ để chơi lại!') : bad('🐞 Đi qua cổng mà không cần chìa khóa — luật bị phá!');
    setKeyBusy(false);
    return;
  }
  if (!(await walkHero(KEY_POS.heroAtGate))) return;
  keyState.touching = true;
  renderKeyHud();
  if (keyGateCondition()) {
    openGate();
    showStageBubble(keyEls.bubble, 'Cổng mở! 🔓', keyState.has === 1 ? 'ok' : 'no');
    keyEls.feedback.innerHTML = keyState.has === 1
      ? ok('✅ Chạm cổng <b>đúng</b> và có chìa = 1 <b>đúng</b> → "và" đúng → phát tin mở cổng, cổng ẩn đi.')
      : bad('🐞 "hoặc": chỉ cần chạm cổng là đúng → cổng mở dù <b>chưa có chìa</b>! Phải dùng "và".');
    setKeyBusy(false);
    return;
  }
  showStageBubble(keyEls.bubble, 'Cần chìa khóa!', 'no');
  await sleep(KEY_WALK_MS / 2);
  keyEls.hero.style.left = KEY_POS.pushBack + '%';
  keyState.touching = false;
  renderKeyHud();
  keyEls.feedback.innerHTML = ok('✅ Chạm cổng nhưng <code>không &lt;có chìa = 1&gt;</code> đúng → bị đẩy lùi và nói "Cần chìa khóa!". Đi nhặt chìa trước nhé!');
  setKeyBusy(false);
}
document.getElementById('btnKeyPick').addEventListener('click', e => { e.stopPropagation(); pickKey(); });
document.getElementById('btnKeyGo').addEventListener('click', e => { e.stopPropagation(); goToGate(); });
document.getElementById('btnKeyFlag').addEventListener('click', e => { e.stopPropagation(); greenFlagKey(); keyEls.feedback.textContent = '🏳️ Cờ xanh: có chìa = 0, chìa khóa hiện lại, cổng đóng.'; });
btnKeyBug.addEventListener('click', e => {
  e.stopPropagation();
  keyState.bug = !keyState.bug;
  btnKeyBug.textContent = `🐞 Dùng "hoặc" thay cho "và": ${keyState.bug ? 'BẬT' : 'TẮT'}`;
  btnKeyBug.classList.toggle('bug-on', keyState.bug);
  renderKeyCode();
  greenFlagKey();
  keyEls.feedback.textContent = keyState.bug ? 'Lỗi đang BẬT: thử đi tới cổng khi chưa có chìa, hoặc nhặt chìa xem sao!' : 'Đã sửa: code dùng lại "và".';
});
renderKeyCode();
greenFlagKey();
