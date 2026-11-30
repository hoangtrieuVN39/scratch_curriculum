const dotsContainer = document.getElementById('dots');
// Global click to advance slide, excluding interactive components
/* 3. PHÒNG THÍ NGHIỆM BIẾN ĐIỂM (#scoreLab) */
let scoreVal = 0;
let scoreRunId = 0;
const lbScoreVal = document.getElementById('lbScoreVal');
const lbSprite = document.getElementById('lbSprite');
const lbStar = document.getElementById('lbStar');
const lbBubble = document.getElementById('lbBubble');
const lbTrophy = document.getElementById('lbTrophy');
const lbFeedback = document.getElementById('lbFeedback');
const btnScoreGood = document.getElementById('btnScoreGood');
const btnScoreBugNoReset = document.getElementById('btnScoreBugNoReset');
const btnScoreBugSet = document.getElementById('btnScoreBugSet');
const btnScoreReset = document.getElementById('btnScoreReset');
function updateScoreDisplay(val) {
  lbScoreVal.textContent = val;
  lbScoreVal.classList.remove('bump');
  void lbScoreVal.offsetWidth;
  lbScoreVal.classList.add('bump');
}
function resetLabVisuals() {
  scoreRunId++;
  lbSprite.style.left = '18%';
  lbStar.style.left = '74%';
  lbStar.style.bottom = '16%';
  lbBubble.classList.remove('show', 'good');
  lbTrophy.classList.remove('show');
}
btnScoreReset.addEventListener('click', e => {
  e.stopPropagation();
  resetLabVisuals();
  scoreVal = 0;
  updateScoreDisplay(0);
  lbFeedback.innerHTML = '🔄 Đã làm mới ván chơi: biến <code>điểm = 0</code>.';
});
async function runScoreStep(mode) {
  resetLabVisuals();
  const runId = scoreRunId;
  btnScoreGood.disabled = true;
  btnScoreBugNoReset.disabled = true;
  btnScoreBugSet.disabled = true;

  if (mode === 'bug-no-reset') {
    // Simulate restarting without resetting score
    lbBubble.textContent = `Bắt đầu ván mới nhưng điểm cũ còn: ${scoreVal}!`;
    lbBubble.classList.add('show');
    lbFeedback.innerHTML = `<span style="color:#dc2626;">⚠️ <strong>BỆNH QUÊN RESET:</strong> Điểm của ván trước (${scoreVal}) không về 0! Luôn cần <code>đặt [điểm] thành 0</code> ngay sau Cờ xanh.</span>`;
    setTimeout(() => {
      btnScoreGood.disabled = false;
      btnScoreBugNoReset.disabled = false;
      btnScoreBugSet.disabled = false;
    }, 500);
    return;
  }

  // Cat moves towards Star
  lbSprite.style.left = '64%';
  await new Promise(r => setTimeout(r, 400));
  if (runId !== scoreRunId) return;

  lbStar.classList.add('hit');
  setTimeout(() => lbStar.classList.remove('hit'), 450);

  if (mode === 'good') {
    scoreVal += 1;
    updateScoreDisplay(scoreVal);
    lbBubble.classList.add('show', 'good');

    if (scoreVal >= 3) {
      lbBubble.textContent = `Thắng rồi! 🎉 Đạt ${scoreVal} điểm!`;
      lbTrophy.classList.add('show');
      lbFeedback.innerHTML = `<span style="color:#15803d;">🎉 <strong>XUẤT SẮC!</strong> Đạt ${scoreVal} điểm → Điều kiện <code>nếu &lt;điểm &gt;= 3&gt; thì</code> kích hoạt chiến thắng!</span>`;
    } else {
      lbBubble.textContent = `Ngon quá! +1 điểm ⭐`;
      lbFeedback.innerHTML = `<span style="color:#15803d;">✅ Dùng đúng <code>thay đổi [điểm] một lượng 1</code>: Mỗi lần chạm sao, điểm tăng thêm 1!</span>`;
    }
    // Star jumps to a new spot
    setTimeout(() => {
      if (runId !== scoreRunId) return;
      lbStar.style.left = '80%';
      lbStar.style.bottom = '35px';
    }, 300);
  } else if (mode === 'bug-set') {
    // Mistakenly using "set score to 1"
    scoreVal = 1;
    updateScoreDisplay(1);
    lbBubble.classList.add('show');
    lbBubble.textContent = `Điểm vẫn cứ là 1! 😐`;
    lbFeedback.innerHTML = `<span style="color:#dc2626;">❌ <strong>LỖI DÙNG NHẦM [ĐẶT]:</strong> Dù chạm bao nhiêu lần, lệnh <code>đặt [điểm] thành 1</code> chỉ gán cố định số 1 chứ không tăng dồn!</span>`;
  }

  setTimeout(() => {
    btnScoreGood.disabled = false;
    btnScoreBugNoReset.disabled = false;
    btnScoreBugSet.disabled = false;
  }, 600);
}
btnScoreGood.addEventListener('click', e => { e.stopPropagation(); runScoreStep('good'); });
btnScoreBugNoReset.addEventListener('click', e => { e.stopPropagation(); runScoreStep('bug-no-reset'); });
btnScoreBugSet.addEventListener('click', e => { e.stopPropagation(); runScoreStep('bug-set'); });
/* 6. CHECKLIST RÀ SOÁT TƯƠNG TÁC */
const checklistItems = document.querySelectorAll('#projectChecklist li');
const checkProgressFill = document.getElementById('checkProgressFill');
const checkStatus = document.getElementById('checkStatus');
function updateChecklistProgress() {
  const checkedCount = document.querySelectorAll('#projectChecklist li.checked').length;
  const totalCount = checklistItems.length;
  const pct = Math.round((checkedCount / totalCount) * 100);
  checkProgressFill.style.width = pct + '%';
  if (checkedCount === totalCount) {
    checkStatus.innerHTML = `<span style="color:#15803d;">🎉 <strong>Tuyệt vời!</strong> Dự án đã sẵn sàng 100% để nộp bài!</span>`;
  } else {
    checkStatus.textContent = `Tiến độ: ${checkedCount} / ${totalCount} mục (${pct}%)`;
  }
}
checklistItems.forEach(item => {
  item.addEventListener('click', e => {
    e.stopPropagation();
    item.classList.toggle('checked');
    updateChecklistProgress();
  });
});
