/* ===== Hằng số & tiện ích dùng chung ===== */
const LAB_FRAME_MS = 33;          // 1 "khung hình" mô phỏng (Scratch thật ~33ms)
const isActive = id => document.getElementById(id).classList.contains('active');
const escapeHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ok = t => `<span style="color:#15803d;">${t}</span>`;
const bad = t => `<span style="color:#dc2626;">${t}</span>`;
function markActive(buttons, activeBtn) { buttons.forEach(b => b.classList.toggle('active', b === activeBtn)); }
function shakeStage(stage) { stage.classList.remove('shake-it'); void stage.offsetWidth; stage.classList.add('shake-it'); }
/* ===== Tiện ích hiển thị điều kiện ===== */
const opPill = inner => `<span class="bool op">${inner}</span>`;
const condPill = emoji => `<span class="bool cond">${emoji}</span>`;
const cmpPill = (rep, op, val, repCls = '') => opPill(`<span class="rep ${repCls}">${rep}</span> ${op} <span class="block-arg">${val}</span>`);
const ifLine = cond => `<span class="block control">nếu ${cond} thì</span>`;
const valChip = v => `<span class="cmp-val ${v ? 't' : 'f'} pop">${v ? 'ĐÚNG' : 'SAI'}</span>`;
const yesNo = v => (v ? 'đúng' : 'sai');
/* ===== LAB 1 (Slide 3): MÁY LOGIC ===== */
const LOGIC_ROWS = [
  { html: opPill(`${condPill('📚')} và ${condPill('☀️')}`), test: (a, b) => a && b, why: (a, b) => `"và" cần cả hai: 📚 ${yesNo(a)}, ☀️ ${yesNo(b)}.` },
  { html: opPill(`${condPill('📚')} hoặc ${condPill('☀️')}`), test: (a, b) => a || b, why: (a, b) => `"hoặc" chỉ cần một cái đúng: 📚 ${yesNo(a)}, ☀️ ${yesNo(b)}.` },
  { html: opPill(`không ${condPill('☀️')}`), test: (a, b) => !b, why: (a, b) => `☀️ đang ${yesNo(b)}, "không" đảo thành ${yesNo(!b)}.` },
  { html: opPill(`${condPill('📚')} và ${opPill(`không ${condPill('☀️')}`)}`), test: (a, b) => a && !b, why: (a, b) => `Làm xong bài (${yesNo(a)}) VÀ trời KHÔNG nắng (${yesNo(!b)}).` }
];
const logicRowsEl = document.getElementById('logicRows');
const logicFeedback = document.getElementById('logicFeedback');
const btnLogicA = document.getElementById('btnLogicA');
const btnLogicB = document.getElementById('btnLogicB');
let logicA = true, logicB = false, logicShown = new Set();
function renderLogic() {
  btnLogicA.textContent = `📚 Làm xong bài: ${logicA ? 'ĐÚNG' : 'SAI'}`;
  btnLogicB.textContent = `☀️ Trời nắng: ${logicB ? 'ĐÚNG' : 'SAI'}`;
  btnLogicA.className = `btn-anim ${logicA ? 'sw-on' : 'sw-off'}`;
  btnLogicB.className = `btn-anim ${logicB ? 'sw-on' : 'sw-off'}`;
  logicRowsEl.innerHTML = LOGIC_ROWS.map((r, i) => {
    const shown = logicShown.has(i);
    const val = shown ? valChip(r.test(logicA, logicB)) : '<span class="cmp-val q">?</span>';
    return `<button class="cmp-row" data-row="${i}"><span>${r.html}</span>${val}</button>`;
  }).join('');
  logicRowsEl.querySelectorAll('[data-row]').forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation();
    const i = Number(btn.dataset.row);
    logicShown = new Set([...logicShown, i]);
    renderLogic();
    const r = LOGIC_ROWS[i];
    const v = r.test(logicA, logicB);
    logicFeedback.innerHTML = (v ? ok : bad)(`Dòng ${i + 1} → <b>${v ? 'ĐÚNG' : 'SAI'}</b>. ${r.why(logicA, logicB)}`);
  }));
}
function setLogicSwitch(isA) {
  if (isA) logicA = !logicA; else logicB = !logicB;
  logicShown = new Set();
  renderLogic();
  logicFeedback.textContent = 'Công tắc đã đổi — cả lớp đoán lại từng dòng rồi bấm để lật!';
}
btnLogicA.addEventListener('click', e => { e.stopPropagation(); setLogicSwitch(true); });
btnLogicB.addEventListener('click', e => { e.stopPropagation(); setLogicSwitch(false); });
document.getElementById('btnLogicAll').addEventListener('click', e => {
  e.stopPropagation();
  logicShown = new Set(LOGIC_ROWS.map((_, i) => i));
  renderLogic();
  const count = LOGIC_ROWS.filter(r => r.test(logicA, logicB)).length;
  logicFeedback.innerHTML = ok(`Có <b>${count}</b> / ${LOGIC_ROWS.length} dòng đúng. Đổi công tắc để thử trường hợp khác!`);
});
document.getElementById('btnLogicHide').addEventListener('click', e => {
  e.stopPropagation();
  logicShown = new Set();
  renderLogic();
  logicFeedback.textContent = 'Đã úp lại. Đoán trước rồi bấm từng dòng để lật!';
});
renderLogic();
/* ===== LAB 2 (Slide 4): MÁY KIỂM TRA SỐ ===== */
const NUM_LAW_MIN = 1, NUM_LAW_MAX = 100, NUM_THINK_MS = 450;
const NUM_MODES = {
  and: { gt: 0, lt: 101, op: 'và' },
  or:  { gt: 0, lt: 101, op: 'hoặc' },
  off: { gt: 1, lt: 100, op: 'và' }
};
const numEls = { code: document.getElementById('numCode'), value: document.getElementById('numValue'), say: document.getElementById('numSay'), rows: document.getElementById('numRows'), log: document.getElementById('numLog'), feedback: document.getElementById('numFeedback') };
const numBtns = [...document.querySelectorAll('#numBtns [data-num]')];
const numModeBtns = [...document.querySelectorAll('#numModes [data-mode]')];
let numMode = 'and', numRunId = 0;
const numCheck = (m, n) => {
  const a = n > m.gt, b = n < m.lt;
  return { a, b, res: m.op === 'và' ? a && b : a || b };
};
function renderNumCode() {
  const m = NUM_MODES[numMode];
  numEls.code.innerHTML = ifLine(opPill(`${cmpPill('trả lời', '&gt;', m.gt, 'sense')} ${m.op} ${cmpPill('trả lời', '&lt;', m.lt, 'sense')}`));
}
function renderNumRows(n, chk) {
  const m = NUM_MODES[numMode];
  numEls.rows.innerHTML = [[`${n} &gt; ${m.gt}`, chk.a], [`${n} &lt; ${m.lt}`, chk.b]]
    .map(([t, v]) => `<div class="cmp-row ${v ? 'match' : 'miss'}"><span>${t}</span>${valChip(v)}</div>`).join('');
}
function resetNum(message) {
  numRunId++;
  numEls.value.textContent = '?';
  numEls.say.className = 'num-say';
  numEls.say.textContent = 'Chờ số…';
  numEls.rows.innerHTML = '';
  numEls.log.innerHTML = '<span class="num-empty">Các số đã thử sẽ hiện ở đây</span>';
  numBtns.forEach(b => { b.disabled = false; });
  if (message) numEls.feedback.textContent = message;
}
function addNumChip(n, says, matchesLaw) {
  numEls.log.querySelector('.num-empty')?.remove();
  const chip = document.createElement('span');
  chip.className = `num-chip ${matchesLaw ? 'good' : 'badc'}`;
  chip.textContent = `${n}: ${says ? 'Hợp lệ' : 'Ngoài'} ${matchesLaw ? '✓' : '✗'}`;
  numEls.log.appendChild(chip);
}
function numMessage(n, chk, inLaw) {
  const m = NUM_MODES[numMode];
  if (chk.res === inLaw) {
    const head = `✅ ${n} &gt; ${m.gt} là <b>${yesNo(chk.a)}</b>, ${n} &lt; ${m.lt} là <b>${yesNo(chk.b)}</b> → "${m.op}" cho <b>${yesNo(chk.res)}</b>. Khớp luật 1–100!`;
    return numMode === 'and' ? ok(head) : ok(`${head} Code 🐞 này đúng với số ${n}… thử thêm các mốc khác xem!`);
  }
  if (numMode === 'or') return bad(`🐞 ${n} &gt; ${m.gt} là <b>${yesNo(chk.a)}</b>, ${n} &lt; ${m.lt} là <b>${yesNo(chk.b)}</b> → "hoặc" chỉ cần một cái đúng nên ${n} được báo <b>Hợp lệ</b>! Khoảng giá trị phải dùng "và".`);
  return bad(`🐞 ${n} &gt; ${m.gt} là <b>${yesNo(chk.a)}</b>, ${n} &lt; ${m.lt} là <b>${yesNo(chk.b)}</b> → số <b>${n}</b> bị báo Ngoài khoảng dù luật cho phép! Mốc phải là <code>&gt; 0</code> và <code>&lt; 101</code>.`);
}
async function runNum(btn) {
  numRunId++;
  const runId = numRunId;
  const n = Number(btn.dataset.num);
  numBtns.forEach(b => { b.disabled = true; });
  markActive(numBtns, btn);
  numEls.value.textContent = String(n);
  numEls.say.className = 'num-say';
  numEls.say.textContent = 'Đang so sánh…';
  numEls.rows.innerHTML = '';
  await sleep(NUM_THINK_MS);
  if (runId !== numRunId) return;
  const chk = numCheck(NUM_MODES[numMode], n);
  const inLaw = n >= NUM_LAW_MIN && n <= NUM_LAW_MAX;
  renderNumRows(n, chk);
  numEls.say.textContent = chk.res ? 'Hợp lệ!' : 'Ngoài khoảng!';
  numEls.say.className = `num-say ${chk.res ? 'ok' : 'no'}`;
  addNumChip(n, chk.res, chk.res === inLaw);
  numEls.feedback.innerHTML = numMessage(n, chk, inLaw);
  numBtns.forEach(b => { b.disabled = false; });
  markActive(numBtns, null);
}
numBtns.forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); runNum(btn); }));
numModeBtns.forEach(btn => btn.addEventListener('click', e => {
  e.stopPropagation();
  numMode = btn.dataset.mode;
  markActive(numModeBtns, btn);
  numModeBtns.forEach(b => b.classList.toggle('bug-on', b === btn && b.dataset.mode !== 'and'));
  renderNumCode();
  resetNum(numMode === 'and' ? 'Code đúng: "> 0" VÀ "< 101". Thử lại các số!' : 'Code 🐞 đang chạy. Thử hết 6 số — số nào bị báo sai?');
}));
renderNumCode();
resetNum();
/* ===== LAB 3 (Slide 5): NGÀY NGHỈ ===== */
const DAY_OFF_A = 'bảy', DAY_OFF_B = 'chủ nhật';
const scratchEquals = (x, y) => x.toLowerCase() === y.toLowerCase();   // "=" của Scratch không phân biệt hoa / thường
const DAY_NOTES = {
  'CHỦ NHẬT': '"=" không phân biệt chữ hoa / thường nên "CHỦ NHẬT" vẫn khớp "chủ nhật".',
  'chu nhat': 'Thiếu dấu là chữ <b>khác</b> "chủ nhật". Máy không đoán ý, chỉ so từng chữ!',
  'thứ bảy': '"thứ bảy" dài hơn "bảy" nên không bằng nhau. Muốn nhận cả "thứ bảy" thì thêm một phép = nữa bằng "hoặc".'
};
const dayEls = { code: document.getElementById('dayCode'), stage: document.getElementById('dayStage'), place: document.getElementById('dayPlace'), kid: document.getElementById('dayKid'), bubble: document.getElementById('dayBubble'), rows: document.getElementById('dayRows'), feedback: document.getElementById('dayFeedback') };
const dayBtns = [...document.querySelectorAll('#dayChips [data-day]')];
const btnDayBug = document.getElementById('btnDayBug');
let dayBug = false;
function renderDayCode() {
  const op = dayBug ? 'và' : 'hoặc';
  dayEls.code.innerHTML = ifLine(opPill(`${cmpPill('trả lời', '=', DAY_OFF_A, 'sense')} ${op} ${cmpPill('trả lời', '=', DAY_OFF_B, 'sense')}`));
}
function resetDay() {
  dayEls.stage.classList.remove('school');
  dayEls.place.textContent = '📅';
  dayEls.kid.className = 'day-kid';
  dayEls.bubble.className = 'stage-bubble';
  dayEls.rows.innerHTML = '';
  markActive(dayBtns, null);
}
function runDay(btn) {
  const ans = btn.dataset.day;
  const a = scratchEquals(ans, DAY_OFF_A), b = scratchEquals(ans, DAY_OFF_B);
  const off = dayBug ? a && b : a || b;
  markActive(dayBtns, btn);
  dayEls.rows.innerHTML = [[`"${ans}" = "${DAY_OFF_A}"`, a], [`"${ans}" = "${DAY_OFF_B}"`, b]]
    .map(([t, v]) => `<div class="cmp-row ${v ? 'match' : 'miss'}"><span>${escapeHtml(t)}</span>${valChip(v)}</div>`).join('');
  dayEls.stage.classList.toggle('school', !off);
  dayEls.place.textContent = off ? '🏖️' : '🏫';
  dayEls.kid.className = 'day-kid';
  void dayEls.kid.offsetWidth;
  dayEls.kid.className = `day-kid ${off ? 'happy' : 'sad'}`;
  dayEls.bubble.textContent = off ? 'Được nghỉ! 🏖️' : 'Đi học thôi! 🎒';
  dayEls.bubble.className = `stage-bubble show ${off ? 'ok' : 'no'}`;
  if (dayBug && (a || b)) {
    dayEls.feedback.innerHTML = bad(`🐞 "${escapeHtml(ans)}" chỉ khớp <b>một</b> chữ. Không câu trả lời nào bằng cả "bảy" lẫn "chủ nhật" → "và" luôn sai, <b>không bao giờ</b> được nghỉ!`);
    return;
  }
  const note = DAY_NOTES[ans];
  const base = `Có ${[a, b].filter(Boolean).length} phép = đúng → "${dayBug ? 'và' : 'hoặc'}" cho <b>${yesNo(off)}</b>.`;
  dayEls.feedback.innerHTML = note ? (off ? ok : bad)(`${base} ${note}`) : (off ? ok(`🏖️ ${base}`) : `🎒 ${base}`);
}
dayBtns.forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); runDay(btn); }));
btnDayBug.addEventListener('click', e => {
  e.stopPropagation();
  dayBug = !dayBug;
  btnDayBug.textContent = `🐞 "và": ${dayBug ? 'BẬT' : 'TẮT'}`;
  btnDayBug.classList.toggle('bug-on', dayBug);
  renderDayCode();
  resetDay();
  dayEls.feedback.textContent = dayBug ? 'Lỗi đang BẬT: code dùng "và". Thử "bảy" và "chủ nhật" xem!' : 'Đã sửa: code dùng "hoặc".';
});
renderDayCode();
/* ===== LAB 4 (Slide 7): ĐÈN THÔNG MINH ===== */
const LAMP_COMBOS = [ { dark: 1, person: 1 }, { dark: 1, person: 0 }, { dark: 0, person: 1 }, { dark: 0, person: 0 } ];
const lampEls = { code: document.getElementById('lampCode'), stage: document.getElementById('lampStage'), sky: document.getElementById('lampSky'), bulb: document.getElementById('lampBulb'), person: document.getElementById('lampPerson'), combos: document.getElementById('lampCombos'), feedback: document.getElementById('lampFeedback') };
const btnLampDark = document.getElementById('btnLampDark');
const btnLampPerson = document.getElementById('btnLampPerson');
const btnLampEco = document.getElementById('btnLampEco');
const btnLampBug = document.getElementById('btnLampBug');
let lamp = { dark: 0, person: 0, eco: 0, bug: false }, lampTried = new Set();
const comboKey = c => `${c.dark}${c.person}`;
function lampIsOn(s) {
  const base = s.bug ? (s.dark === 1 || s.person === 1) : (s.dark === 1 && s.person === 1);
  return base && s.eco !== 1;
}
function renderLampCode() {
  const op = lamp.bug ? 'hoặc' : 'và';
  const main = opPill(`${cmpPill('trời tối', '=', 1)} ${op} ${cmpPill('có người', '=', 1)}`);
  const cond = lamp.eco ? opPill(`${main} và ${opPill(`không ${cmpPill('tiết kiệm', '=', 1)}`)}`) : main;
  lampEls.code.innerHTML = ifLine(cond);
}
function renderLampCombos() {
  lampEls.combos.innerHTML = LAMP_COMBOS.map(c => {
    const tried = lampTried.has(comboKey(c));
    const on = lampIsOn({ ...lamp, ...c });
    const label = `${c.dark ? '🌙' : '☀️'} ${c.person ? '🧍' : '—'}`;
    return `<div class="lamp-combo ${tried ? 'tried' : ''} ${tried && on ? 'lit' : ''}">${label}<b>${tried ? (on ? '💡' : '⚫') : '?'}</b></div>`;
  }).join('');
}
function renderLamp() {
  const on = lampIsOn(lamp);
  btnLampDark.textContent = `🌙 Phím t · trời tối = ${lamp.dark}`;
  btnLampPerson.textContent = `🧍 Phím n · có người = ${lamp.person}`;
  btnLampDark.className = `btn-anim ${lamp.dark ? 'sw-on' : 'sw-off'}`;
  btnLampPerson.className = `btn-anim ${lamp.person ? 'sw-on' : 'sw-off'}`;
  lampEls.stage.classList.toggle('dark', lamp.dark === 1);
  lampEls.sky.textContent = lamp.dark ? '🌙' : '☀️';
  lampEls.person.classList.toggle('away', lamp.person === 0);
  lampEls.bulb.classList.toggle('on', on);
  renderLampCombos();
}
function lampSummary() {
  const litCount = LAMP_COMBOS.filter(c => lampIsOn({ ...lamp, ...c })).length;
  if (lamp.eco) return ok(`💤 Chế độ tiết kiệm BẬT: <code>không &lt;tiết kiệm = 1&gt;</code> là sai → đèn <b>luôn tắt</b> ở cả 4 trường hợp.`);
  if (lamp.bug) return bad(`🐞 Đủ 4 trường hợp nhưng đèn sáng <b>${litCount}</b> lần — sáng cả ban ngày khi có người! "hoặc" chỉ cần một điều đúng. Luật cần "và".`);
  return ok(`🎉 Đủ 4 trường hợp: đèn chỉ sáng <b>${litCount}</b> lần — khi trời tối <b>và</b> có người. Đúng luật!`);
}
function toggleLamp(field) {
  lamp = { ...lamp, [field]: lamp[field] ? 0 : 1 };
  lampTried = new Set([...lampTried, comboKey(lamp)]);
  renderLamp();
  const on = lampIsOn(lamp);
  if (lampTried.size === LAMP_COMBOS.length) { lampEls.feedback.innerHTML = lampSummary(); return; }
  const msg = `trời tối = ${lamp.dark}, có người = ${lamp.person} → đèn <b>${on ? 'SÁNG' : 'TẮT'}</b>. Đã thử ${lampTried.size} / ${LAMP_COMBOS.length} trường hợp.`;
  lampEls.feedback.innerHTML = on ? ok(`💡 ${msg}`) : `⚫ ${msg}`;
}
function setLampMode(field, value, message) {
  lamp = { ...lamp, [field]: value };
  lampTried = new Set([comboKey(lamp)]);
  renderLampCode();
  renderLamp();
  lampEls.feedback.textContent = message;
}
btnLampDark.addEventListener('click', e => { e.stopPropagation(); toggleLamp('dark'); });
btnLampPerson.addEventListener('click', e => { e.stopPropagation(); toggleLamp('person'); });
btnLampEco.addEventListener('click', e => {
  e.stopPropagation();
  const eco = lamp.eco ? 0 : 1;
  btnLampEco.textContent = `💤 Tiết kiệm (thử thêm): ${eco ? 'BẬT' : 'TẮT'}`;
  btnLampEco.classList.toggle('active', eco === 1);
  setLampMode('eco', eco, eco ? 'Tiết kiệm BẬT: thêm "và không <tiết kiệm = 1>". Thử lại 4 trường hợp!' : 'Tiết kiệm TẮT. Thử lại 4 trường hợp!');
});
btnLampBug.addEventListener('click', e => {
  e.stopPropagation();
  const bug = !lamp.bug;
  btnLampBug.textContent = `🐞 Dùng "hoặc": ${bug ? 'BẬT' : 'TẮT'}`;
  btnLampBug.classList.toggle('bug-on', bug);
  setLampMode('bug', bug, bug ? 'Lỗi đang BẬT: code dùng "hoặc". Thử lại đủ 4 trường hợp — đèn sáng mấy lần?' : 'Đã sửa: code dùng "và". Thử lại 4 trường hợp!');
});
lampTried = new Set([comboKey(lamp)]);
renderLampCode();
renderLamp();
