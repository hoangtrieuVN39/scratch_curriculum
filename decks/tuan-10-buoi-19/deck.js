/* KHỞI ĐỘNG — LOA PHÁT THANH LỚP HỌC */
const LOUD_MESSAGES = {
  tho:     { label: '🐰 Con thỏ!',  react: '🙋 giơ tay lên!' },
  batdau:  { label: '🚀 Bắt đầu!',  react: '🏃 chạy lên!' },
  ketthuc: { label: '🏁 Kết thúc!', react: '🛑 dừng lại!' }
};
const LOUD_CYCLE = [null, 'tho', 'batdau', 'ketthuc'];
const loudListeners = [
  { emoji: '🧒', name: 'Bạn An',   sub: 'tho' },
  { emoji: '👧', name: 'Bạn Bình', sub: 'batdau' },
  { emoji: '🧑‍🚀', name: 'Bạn Chi',  sub: 'batdau' },
  { emoji: '🤖', name: 'Bạn Dũng', sub: null }
];
const LOUD_IDLE_TEXT = '😴 đang chờ';
const loudNodesEl = document.getElementById('loudNodes');
const loudWave = document.getElementById('loudWave');
const loudFeedback = document.getElementById('loudFeedback');
const LOUD_FEEDBACK_DEFAULT = 'Thử hô từng tin: bạn nào đăng ký đúng tin đó sẽ phản ứng NGAY, bạn khác đứng yên!';
function loudSubLabel(sub) { return sub ? `👂 Nghe: ${LOUD_MESSAGES[sub].label}` : '🙉 Chưa nghe tin nào'; }
function renderLoudNodes() {
  loudNodesEl.innerHTML = loudListeners.map((l, i) =>
    `<div class="loud-node" id="loudNode${i}"><b>${l.emoji}</b><span class="ln-name">${l.name}</span><span class="ln-status">${LOUD_IDLE_TEXT}</span><button class="btn-sub" data-listener="${i}">${loudSubLabel(l.sub)}</button></div>`
  ).join('');
  loudNodesEl.querySelectorAll('.btn-sub').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const l = loudListeners[Number(btn.dataset.listener)];
      l.sub = LOUD_CYCLE[(LOUD_CYCLE.indexOf(l.sub) + 1) % LOUD_CYCLE.length];
      btn.textContent = loudSubLabel(l.sub);
      loudFeedback.textContent = LOUD_FEEDBACK_DEFAULT;
    });
  });
}
function shoutLoud(msgId) {
  const msg = LOUD_MESSAGES[msgId];
  loudWave.textContent = `📢 Thầy/Cô hô: "${msg.label}"`;
  loudWave.classList.remove('show'); void loudWave.offsetWidth; loudWave.classList.add('show');
  let heard = 0;
  loudListeners.forEach((l, i) => {
    const node = document.getElementById('loudNode' + i);
    const status = node.querySelector('.ln-status');
    node.classList.remove('awake'); void node.offsetWidth;
    if (l.sub === msgId) {
      heard++;
      node.classList.add('awake');
      status.textContent = msg.react;
    } else {
      status.textContent = l.sub ? '😐 tin khác, đứng yên' : '🙉 không đăng ký';
    }
  });
  loudFeedback.innerHTML = heard === 0
    ? '<span style="color:#dc2626;">🙉 Chưa ai đăng ký nghe tin này nên không ai phản ứng. Bấm 👂 để đổi tin cho các bạn!</span>'
    : `<span style="color:#15803d;">🎉 Hô 1 lần, <strong>${heard} bạn</strong> nghe thấy và làm theo cùng lúc. Các bạn còn lại không đăng ký tin này nên đứng yên!</span>`;
}
function resetLoud() {
  loudListeners[0].sub = 'tho'; loudListeners[1].sub = 'batdau'; loudListeners[2].sub = 'batdau'; loudListeners[3].sub = null;
  renderLoudNodes();
  loudWave.classList.remove('show');
  loudWave.textContent = '📢 Chưa ai hô tin nào';
  loudFeedback.textContent = LOUD_FEEDBACK_DEFAULT;
}
document.querySelectorAll('#loudLab [data-msg]').forEach(btn => {
  btn.addEventListener('click', e => { e.stopPropagation(); shoutLoud(btn.dataset.msg); });
});
document.getElementById('btnLoudReset').addEventListener('click', e => { e.stopPropagation(); resetLoud(); });
renderLoudNodes();
/* DEMO 1 — PHÒNG THÍ NGHIỆM TÊN TIN */
const BC_STAGGER_MS = 350;
const BC_AWAKE_TEXT = ['🐱 nhận tin → nói!', '⭐ nhận tin → chạy!', '📋 nhận tin → hiện điểm!'];
const BC_DEFAULT_FEEDBACK = 'Cả 3 sprite đều chờ tin <code>BatDau</code>. Bấm thử 2 nút đầu để so sánh!';
const bcWave = document.getElementById('bcWave');
const bcNodes = [0, 1, 2].map(i => document.getElementById('bcNode' + i));
const bcFeedback = document.getElementById('bcFeedback');
let bcRunId = 0;
function resetBc() {
  bcRunId++;
  bcWave.classList.remove('show');
  bcNodes.forEach(node => {
    node.classList.remove('awake', 'deaf');
    node.querySelector('.bc-status').textContent = '😴 đang chờ';
  });
  bcFeedback.innerHTML = BC_DEFAULT_FEEDBACK;
}
async function runBroadcast(isCorrect) {
  resetBc();
  const runId = bcRunId;
  bcWave.textContent = isCorrect ? '📢 phát tin BatDau' : '📢 phát tin BatDao';
  bcWave.classList.add('show');
  for (let i = 0; i < bcNodes.length; i++) {
    await sleep(BC_STAGGER_MS);
    if (runId !== bcRunId) return;
    const node = bcNodes[i];
    node.classList.add(isCorrect ? 'awake' : 'deaf');
    node.querySelector('.bc-status').textContent = isCorrect ? BC_AWAKE_TEXT[i] : '🙉 không nghe thấy';
  }
  bcFeedback.innerHTML = isCorrect
    ? '<span style="color:#15803d;">🎉 Cả 3 sprite đều nhận được tin <code>BatDau</code> — kể cả Mèo, Sao, Bảng điểm không hề bị bấm!</span>'
    : '<span style="color:#dc2626;">⚠️ NutPlay phát <code>BatDao</code> nhưng các sprite chờ <code>BatDau</code> — khác tên nên không ai nghe. Tên tin phải giống hệt nhau!</span>';
}
document.getElementById('btnBcOk').addEventListener('click', e => { e.stopPropagation(); runBroadcast(true); });
document.getElementById('btnBcBad').addEventListener('click', e => { e.stopPropagation(); runBroadcast(false); });
document.getElementById('btnBcReset').addEventListener('click', e => { e.stopPropagation(); resetBc(); });
/* DEMO 2 — PHÁT TIN vs PHÁT TIN VÀ ĐỢI */
const WL_TICK_MS = 700;
const WL_COUNT_STEPS = 3;
const WL_DEFAULT_FEEDBACK = 'Chạy từng cách rồi nhìn: Mèo nói "Đã gửi tin xong!" vào lúc nào?';
const wlCatBubble = document.getElementById('wlCatBubble');
const wlBotBubble = document.getElementById('wlBotBubble');
const wlCatLane = document.getElementById('wlCatLane');
const wlBotLane = document.getElementById('wlBotLane');
const wlClock = document.getElementById('wlClock');
const wlFeedback = document.getElementById('wlFeedback');
const wlRunButtons = [document.getElementById('btnWlPlain'), document.getElementById('btnWlWait')];
let wlRunId = 0;
function resetWait() {
  wlRunId++;
  [wlCatBubble, wlBotBubble].forEach(b => b.classList.remove('show', 'waiting'));
  [wlCatLane, wlBotLane].forEach(l => l.classList.remove('busy'));
  wlClock.textContent = '⏱️ Chưa chạy';
  wlFeedback.textContent = WL_DEFAULT_FEEDBACK;
  wlRunButtons.forEach(b => { b.disabled = false; });
}
async function runWait(waitForReceivers) {
  resetWait();
  const runId = wlRunId;
  wlRunButtons.forEach(b => { b.disabled = true; });
  wlBotLane.classList.add('busy');
  wlCatLane.classList.add('busy');
  if (waitForReceivers) {
    wlCatBubble.textContent = '⏳ đang đợi Robot…';
    wlCatBubble.classList.add('show', 'waiting');
  } else {
    wlCatBubble.textContent = '📢 Đã gửi tin xong!';
    wlCatBubble.classList.add('show');
  }
  for (let sec = 1; sec <= WL_COUNT_STEPS; sec++) {
    wlBotBubble.textContent = `🤖 ${sec}`;
    wlBotBubble.classList.remove('show'); void wlBotBubble.offsetWidth; wlBotBubble.classList.add('show');
    wlClock.textContent = `⏱️ Robot đang đếm: ${sec} / ${WL_COUNT_STEPS}`;
    await sleep(WL_TICK_MS);
    if (runId !== wlRunId) return;
  }
  wlBotBubble.classList.remove('show');
  wlBotLane.classList.remove('busy');
  if (waitForReceivers) {
    wlCatBubble.classList.remove('waiting');
    wlCatBubble.textContent = '📢 Đã gửi tin xong!';
    wlCatBubble.classList.remove('show'); void wlCatBubble.offsetWidth; wlCatBubble.classList.add('show');
  }
  wlClock.textContent = '⏱️ Xong!';
  wlFeedback.innerHTML = waitForReceivers
    ? '<span style="color:#b45309;">⏳ Mèo chỉ nói SAU KHI Robot đếm xong. "… và đợi" dùng khi em cần việc của sprite khác xong trước!</span>'
    : '<span style="color:#15803d;">📢 Mèo nói NGAY lúc Robot mới bắt đầu đếm — phát tin thường không chờ ai cả!</span>';
  wlCatLane.classList.remove('busy');
  wlRunButtons.forEach(b => { b.disabled = false; });
}
document.getElementById('btnWlPlain').addEventListener('click', e => { e.stopPropagation(); runWait(false); });
document.getElementById('btnWlWait').addEventListener('click', e => { e.stopPropagation(); runWait(true); });
document.getElementById('btnWlReset').addEventListener('click', e => { e.stopPropagation(); resetWait(); });
/* DEMO 3 — THẮNG / THUA BẰNG TIN NHẮN */
const END_WIN_SCORE = 5;
const END_STAR_BUG_JUMP = 4;
const END_SAY_MS = 1100;
const END_BUG_TICK_MS = 70;
const END_BUG_REPEATS = 25;
const END_FEEDBACK_DEFAULT = 'Thử thắng, thử thua. Rồi bật từng 🐞 để xem điều gì hỏng!';
const endScoreEl = document.getElementById('endScore');
const endIdle = document.getElementById('endIdle');
const endScreen = document.getElementById('endScreen');
const endLog = document.getElementById('endLog');
const endFeedback = document.getElementById('endFeedback');
const btnEndStarBug = document.getElementById('btnEndStarBug');
const btnEndStopBug = document.getElementById('btnEndStopBug');
const endButtons = ['btnEndStar', 'btnEndEdge', 'btnEndStarBug', 'btnEndStopBug'].map(id => document.getElementById(id));
let endScore = 0, endOver = false, endStarBug = false, endStopBug = false, endTicker = null, endRunId = 0;
function setEndButtons(disabled) { endButtons.forEach(b => { b.disabled = disabled; }); }
async function finishEnd(kind) {
  endOver = true;
  setEndButtons(true);
  const runId = ++endRunId;
  const msgName = kind === 'win' ? 'Thang' : 'Thua';
  endIdle.style.display = 'none';
  endScreen.className = `end-screen show ${kind}`;
  endScreen.textContent = kind === 'win' ? '🏆 Chiến thắng!' : '💀 Game Over!';
  if (!endStopBug) {
    endLog.textContent = `📢 phát tin ${msgName} (đúng 1 lần) → Bảng thông báo nói 2 giây…`;
    await sleep(END_SAY_MS);
    if (runId !== endRunId) return;
    endLog.textContent = `📢 phát tin ${msgName} (đúng 1 lần) → nói xong → dừng lại [tất cả] ⛔ game dừng hẳn.`;
    endFeedback.innerHTML = `<span style="color:#15803d;">🎉 Có <code>dừng lại [kịch bản này]</code> nên tin <code>${msgName}</code> chỉ phát 1 lần. Bảng thông báo nói xong và game dừng hẳn.</span>`;
    return;
  }
  let sent = 0;
  endScreen.classList.add('shake');
  endTicker = setInterval(() => {
    sent++;
    endLog.textContent = `📢 phát tin ${msgName}… lần thứ ${sent}! Bảng thông báo bị bắt đầu lại 🔁`;
    if (sent >= END_BUG_REPEATS) {
      clearInterval(endTicker);
      endTicker = null;
      endFeedback.innerHTML = `<span style="color:#dc2626;">🐞 Vòng lặp <code>liên tục</code> phát tin <code>${msgName}</code> mỗi khung hình, nên <code>nói … 2 giây</code> không bao giờ xong và <code>dừng lại [tất cả]</code> không bao giờ chạy tới. Phải thêm <code>dừng lại [kịch bản này]</code>!</span>`;
    }
  }, END_BUG_TICK_MS);
}
function endTouchStar() {
  if (endOver) return;
  const gained = endStarBug ? END_STAR_BUG_JUMP : 1;
  endScore = Math.min(END_WIN_SCORE, endScore + gained);
  endScoreEl.textContent = endScore;
  bumpEl(endScoreEl);
  if (endStarBug) {
    endLog.textContent = `📮 Sao đứng yên nên Mèo chạm nhiều khung hình liền: Điểm nhảy +${gained}!`;
    endFeedback.innerHTML = '<span style="color:#b45309;">🚀 Chạm 1 sao mà Điểm nhảy quá nhanh. Sao cần <code>đi tới [vị trí ngẫu nhiên]</code> ngay sau khi bị chạm.</span>';
  } else {
    endLog.textContent = '📮 Sao bị chạm: Điểm +1, Sao đi tới vị trí ngẫu nhiên — chưa có tin nào được phát.';
    endFeedback.textContent = END_FEEDBACK_DEFAULT;
  }
  if (endScore >= END_WIN_SCORE) finishEnd('win');
}
function endTouchEdge() {
  if (endOver) return;
  finishEnd('lose');
}
function resetEnd() {
  endRunId++;
  if (endTicker) { clearInterval(endTicker); endTicker = null; }
  endScore = 0; endOver = false; endStarBug = false; endStopBug = false;
  btnEndStarBug.classList.remove('on');
  btnEndStopBug.classList.remove('on');
  setEndButtons(false);
  endScoreEl.textContent = endScore;
  endIdle.style.display = '';
  endScreen.className = 'end-screen';
  endLog.textContent = '📮 Chưa có tin nhắn nào được phát.';
  endFeedback.textContent = END_FEEDBACK_DEFAULT;
}
document.getElementById('btnEndStar').addEventListener('click', e => { e.stopPropagation(); endTouchStar(); });
document.getElementById('btnEndEdge').addEventListener('click', e => { e.stopPropagation(); endTouchEdge(); });
btnEndStarBug.addEventListener('click', e => { e.stopPropagation(); endStarBug = !endStarBug; btnEndStarBug.classList.toggle('on', endStarBug); });
btnEndStopBug.addEventListener('click', e => { e.stopPropagation(); endStopBug = !endStopBug; btnEndStopBug.classList.toggle('on', endStopBug); });
document.getElementById('btnEndReset').addEventListener('click', e => { e.stopPropagation(); resetEnd(); });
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
