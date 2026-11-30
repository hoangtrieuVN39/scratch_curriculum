/* PHÒNG THÍ NGHIỆM PHÁT TIN */
const BC_STAGGER_MS = 350;
const BC_HOP_MS = 500;
const BC_DEAF_MS = 700;
const bcSprites = [0, 1, 2].map(i => document.getElementById('bcSp' + i));
const bcTag = document.getElementById('bcTag');
const bcPlay = document.getElementById('bcPlay');
const bcFeedback = document.getElementById('bcFeedback');
const BC_FEEDBACK_IDLE = 'Bấm thử 2 nút phát tin: cả 3 nhân vật đều đang <strong>chờ nghe</strong> tin <code>batdau</code>.';
let bcRunId = 0;
function bcClearSprites() {
  bcSprites.forEach(sp => {
    sp.classList.remove('hop', 'deaf');
    sp.querySelector('.bc-bubble').textContent = '';
  });
}
function resetBc() {
  bcRunId++;
  bcClearSprites();
  bcTag.textContent = 'trạng thái: chờ';
  bcPlay.classList.remove('hidden');
  bcFeedback.innerHTML = BC_FEEDBACK_IDLE;
}
async function runBc(isCorrect) {
  resetBc();
  const runId = bcRunId;
  bcTag.textContent = isCorrect ? 'đã phát tin: batdau' : 'đã phát tin: "bat dau"';
  bcPlay.classList.add('hidden');
  await sleep(BC_STAGGER_MS);
  if (runId !== bcRunId) return;
  for (const sp of bcSprites) {
    if (isCorrect) {
      sp.classList.add('hop');
      sp.querySelector('.bc-bubble').textContent = 'Mình nghe rồi! 🎉';
      await sleep(BC_STAGGER_MS);
    } else {
      sp.classList.add('deaf');
      sp.querySelector('.bc-bubble').textContent = '🙉 …';
    }
    if (runId !== bcRunId) return;
  }
  await sleep(isCorrect ? BC_HOP_MS : BC_DEAF_MS);
  if (runId !== bcRunId) return;
  if (isCorrect) {
    bcTag.textContent = 'trạng thái: chơi';
    bcFeedback.innerHTML = '<span style="color:#15803d;">🎉 Một tin, <strong>cả 3 nhân vật</strong> cùng nghe! Tên tin hai đầu giống hệt nhau nên chạy ngay.</span>';
  } else {
    bcTag.textContent = 'trạng thái: vẫn chờ…';
    bcFeedback.innerHTML = '<span style="color:#dc2626;">⚠️ Không ai nghe! Tin <code>"bat dau"</code> (có dấu cách) khác tin <code>batdau</code> nên khối <strong>khi nhận</strong> không chạy.</span>';
  }
}
document.getElementById('btnBcOk').addEventListener('click', e => { e.stopPropagation(); runBc(true); });
document.getElementById('btnBcBad').addEventListener('click', e => { e.stopPropagation(); runBc(false); });
document.getElementById('btnBcReset').addEventListener('click', e => { e.stopPropagation(); resetBc(); });
/* MÁY 4 TRẠNG THÁI */
const ST_COUNT_MS = 700;
const ST_SCORE_MS = 600;
const ST_COUNTDOWN = [3, 2, 1];
const stChips = document.querySelectorAll('.st-chip');
const stBig = document.getElementById('stBig');
const stPlay = document.getElementById('stPlay');
const stFeedback = document.getElementById('stFeedback');
const btnStLock = document.getElementById('btnStLock');
const ST_FEEDBACK_IDLE = 'Thử bấm Play, rồi bấm Play <strong>lần nữa giữa ván</strong> — khi tắt khóa thì sao?';
let stRunId = 0, stState = 'chờ', stScore = 0, stLocked = true;
function setStState(name) {
  stState = name;
  stChips.forEach(c => c.classList.toggle('on', c.dataset.st === name));
}
function resetSt() {
  stRunId++;
  stScore = 0;
  setStState('chờ');
  stBig.textContent = '😴 Chờ bấm Play';
  stPlay.classList.remove('hidden');
  stFeedback.innerHTML = ST_FEEDBACK_IDLE;
}
async function runSt() {
  const restarted = stState !== 'chờ';
  const runId = ++stRunId;
  stScore = 0;
  if (stLocked) stPlay.classList.add('hidden');
  setStState('đếm ngược');
  if (restarted) stFeedback.innerHTML = '<span style="color:#dc2626;">⚠️ Nút Play không khóa nên bấm lại giữa ván làm game <strong>đếm ngược lại từ đầu</strong>, mất hết điểm!</span>';
  else stFeedback.textContent = 'Đang đếm ngược… (thử bấm Play lần nữa xem!)';
  for (const n of ST_COUNTDOWN) {
    stBig.textContent = String(n);
    await sleep(ST_COUNT_MS);
    if (runId !== stRunId) return;
  }
  setStState('chơi');
  if (!restarted) stFeedback.textContent = 'Đang chơi! Điểm tăng dần — bấm "Chạm biên" để thua.';
  while (runId === stRunId) {
    stBig.textContent = `🏃 Điểm: ${stScore}`;
    await sleep(ST_SCORE_MS);
    if (runId !== stRunId) return;
    stScore++;
  }
}
function pressStPlay() {
  if (stLocked && stState !== 'chờ') {
    stFeedback.innerHTML = '<span style="color:#15803d;">🔒 Nút Play đã ẩn nên <strong>không bấm được</strong> giữa ván. Bấm "cờ xanh" để hiện lại.</span>';
    return;
  }
  runSt();
}
function pressStLose() {
  if (stState !== 'chơi') {
    stFeedback.innerHTML = '<span style="color:#b45309;">💡 Chỉ thua được khi đang ở trạng thái <strong>Chơi</strong>. Bấm Play và chờ đếm ngược xong nhé!</span>';
    return;
  }
  stRunId++;
  setStState('kết thúc');
  stBig.textContent = `💀 Game Over — Điểm: ${stScore}`;
  stFeedback.innerHTML = '<span style="color:#dc2626;">💥 Chạm biên! <code>phát tin thua</code> → <code>dừng lại [tất cả]</code>. Chỉ khi bấm cờ xanh nút Play mới hiện lại.</span>';
}
function toggleStLock() {
  stLocked = !stLocked;
  btnStLock.textContent = `🔒 Nút Play tự khóa: ${stLocked ? 'BẬT' : 'TẮT'}`;
  if (!stLocked) stPlay.classList.remove('hidden');
  else if (stState !== 'chờ') stPlay.classList.add('hidden');
}
document.getElementById('btnStPlay').addEventListener('click', e => { e.stopPropagation(); pressStPlay(); });
document.getElementById('btnStLose').addEventListener('click', e => { e.stopPropagation(); pressStLose(); });
btnStLock.addEventListener('click', e => { e.stopPropagation(); toggleStLock(); });
document.getElementById('btnStReset').addEventListener('click', e => { e.stopPropagation(); resetSt(); });
