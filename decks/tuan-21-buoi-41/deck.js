/* ===== SLIDE 4: KHỞI ĐỘNG GAME LAB ===== */
const CAP_BASE_APPEAL = 15;
const CAP_STEP_APPEAL = 21.25;
const CAP_STEP_MS = 380;
const capStage = document.getElementById('capStage');
const capLevelText = document.getElementById('capLevelText');
const capDiffText = document.getElementById('capDiffText');
const capTechText = document.getElementById('capTechText');
const capFxBadge = document.getElementById('capFxBadge');
const capPlat2 = document.getElementById('capPlat2');
const capHero = document.getElementById('capHero');
const capEnemy = document.getElementById('capEnemy');
const capTag = document.getElementById('capTag');
const btnCapPlay = document.getElementById('btnCapPlay');
const meterFill = document.getElementById('meterFill');
const meterValue = document.getElementById('meterValue');
const gameFeedback = document.getElementById('gameFeedback');
const capFeatures = { levels: false, scaling: false, broadcast: false, advtech: false };
let capRunId = 0;
function renderCapLab() {
  const count = Object.values(capFeatures).filter(Boolean).length;
  const appeal = Math.round(CAP_BASE_APPEAL + count * CAP_STEP_APPEAL);
  meterFill.style.width = appeal + '%';
  meterValue.textContent = appeal + '%';
  capLevelText.textContent = capFeatures.levels ? '1 / 3' : '1 / 1';
  capDiffText.textContent = capFeatures.scaling ? 'Dễ ➡️ Vừa ➡️ Khó' : 'Cố định';
  capTechText.textContent = capFeatures.advtech ? 'Platformer / List / Pen' : 'Cơ bản';
  capPlat2.style.display = capFeatures.scaling ? 'block' : 'none';
  capEnemy.style.display = capFeatures.scaling ? 'block' : 'none';
  capFxBadge.style.display = capFeatures.advtech ? 'block' : 'none';
  document.querySelectorAll('#gameLab .sw').forEach(sw => {
    sw.classList.toggle('on', capFeatures[sw.dataset.feature]);
  });
  if (count === 0) {
    gameFeedback.textContent = 'Game 1 màn (Tháng 4): độ khó cố định, chơi 1 ván là hết. Hãy bật thử từng mảnh ghép!';
  } else if (count < 4) {
    gameFeedback.innerHTML = `<span style="color:#0284c7;">✨ Đã bật <b>${count}/4</b> mảnh ghép (${appeal}%). Bấm "▶️ Chạy thử hành trình" để xem!</span>`;
  } else {
    gameFeedback.innerHTML = '<span style="color:#15803d;">🌟 Đủ 4 mảnh ghép (100%)! Đây chính là cấu trúc Game Lớn Nhiều Màn của Tháng 6!</span>';
  }
}
async function runCapScene() {
  const runId = ++capRunId;
  btnCapPlay.disabled = true;
  const maxLv = capFeatures.levels ? 3 : 1;
  const bgClasses = ['', 'lv2', 'lv3'];
  for (let lv = 1; lv <= maxLv; lv++) {
    capStage.className = 'cap-stage ' + bgClasses[lv - 1];
    capLevelText.textContent = `${lv} / ${maxLv}`;
    capHero.style.left = '12%';
    capHero.style.bottom = '28%';
    capTag.textContent = `🗺️ Đang chơi Màn ${lv}` + (capFeatures.scaling ? (lv === 1 ? ' (Dễ)' : lv === 2 ? ' (Vừa - thêm bệ)' : ' (Khó - thêm địch!)') : ' (Độ khó cố định)');
    await sleep(CAP_STEP_MS);
    if (runId !== capRunId) return;
    capHero.style.left = '44%';
    if (capFeatures.advtech) capHero.style.bottom = '58%';
    await sleep(CAP_STEP_MS);
    if (runId !== capRunId) return;
    capHero.style.left = '80%';
    capHero.style.bottom = '28%';
    if (lv < maxLv) {
      capTag.textContent = capFeatures.broadcast
        ? `📢 Chạm cờ! phát tin [QuaMan] ➡️ Đổi phông & về vạch xuất phát Màn ${lv + 1}!`
        : `⚠️ Chưa có phát tin [QuaMan] nên phông nền và chướng ngại không biết lúc nào đổi!`;
      await sleep(CAP_STEP_MS + 180);
      if (runId !== capRunId) return;
    }
  }
  capTag.textContent = maxLv === 3
    ? '🏆 Vượt qua cả 3 màn! Người chơi hào hứng từ đầu đến cuối!'
    : '😐 Mới đi hết 1 màn đã kết thúc — thêm màn 2, 3 sẽ cuốn hút hơn nhiều!';
  btnCapPlay.disabled = false;
}
document.querySelectorAll('#gameLab .sw').forEach(sw => {
  sw.addEventListener('click', e => {
    e.stopPropagation();
    capRunId++;
    btnCapPlay.disabled = false;
    capFeatures[sw.dataset.feature] = !capFeatures[sw.dataset.feature];
    renderCapLab();
  });
});
btnCapPlay.addEventListener('click', e => { e.stopPropagation(); runCapScene(); });
renderCapLab();
/* ===== SLIDE 5: LAB 1 — BIẾN MÀN HIỆN TẠI & PHÁT TIN QUAMAN ===== */
const LVL_STEP_MS = 320;
const lvlStage = document.getElementById('lvlStage');
const lvlNum = document.getElementById('lvlNum');
const lvlScore = document.getElementById('lvlScore');
const lvlBg = document.getElementById('lvlBg');
const lvlWave = document.getElementById('lvlWave');
const lvlHero = document.getElementById('lvlHero');
const lvlFeedback = document.getElementById('lvlFeedback');
let lvlState = { man: 1, score: 0 };
let lvlRunId = 0;
function renderLvlHud(scoreBad = false, manBad = false) {
  lvlNum.textContent = lvlState.man;
  lvlNum.className = manBad ? 'no' : '';
  lvlScore.textContent = lvlState.score;
  lvlScore.className = scoreBad ? 'no' : 'ok';
  const bgs = ['man1', 'man2', 'man3'];
  lvlBg.textContent = bgs[Math.min(2, lvlState.man - 1)];
  lvlStage.className = 'lvl-stage' + (lvlState.man === 2 ? ' man2' : lvlState.man >= 3 ? ' man3' : '');
}
function resetLvlLab() {
  lvlRunId++;
  lvlState = { man: 1, score: 0 };
  lvlWave.classList.remove('show');
  lvlHero.style.left = '10%';
  renderLvlHud();
  lvlFeedback.innerHTML = '🏳️ Đã bấm cờ xanh: <code>màn hiện tại = 1</code>, <code>điểm = 0</code>, Robot ở vạch xuất phát <code>(-180, -80)</code>.';
}
async function runLvlPass(mode) {
  const runId = ++lvlRunId;
  lvlWave.classList.remove('show');
  lvlState.score += 10;
  renderLvlHud();
  lvlHero.style.left = '78%';
  await sleep(LVL_STEP_MS);
  if (runId !== lvlRunId) return;

  if (mode === 'ok') {
    if (lvlState.man < 3) {
      lvlState.man++;
      lvlWave.textContent = `📢 phát tin QuaMan (màn ${lvlState.man})`;
      lvlWave.classList.add('show');
      lvlHero.style.left = '10%';
      renderLvlHud();
      lvlFeedback.innerHTML = `<span style="color:#15803d;">✅ Tăng <code>màn hiện tại</code> lên <b>${lvlState.man}</b>, đưa Robot về <code>x: -180</code> ngay, giữ nguyên <b>${lvlState.score} điểm</b> và phát tin <code>QuaMan</code>!</span>`;
    } else {
      lvlWave.textContent = '🏆 phát tin ThangChungCuoc!';
      lvlWave.classList.add('show');
      lvlFeedback.innerHTML = '<span style="color:#15803d;">🏆 Đã vượt hết Màn 3 ➡️ Phát tin <code>ThangChungCuoc</code>!</span>';
    }
  } else if (mode === 'noMove') {
    for (let i = 0; i < 6; i++) {
      lvlState.man++;
      renderLvlHud(false, true);
      await sleep(90);
      if (runId !== lvlRunId) return;
    }
    lvlWave.textContent = '🐞 Chạm cờ liên tục!';
    lvlWave.classList.add('show');
    lvlFeedback.innerHTML = `<span style="color:#dc2626;">🐞 Quên <code>đi tới điểm x: -180 y: -80</code>: Robot vẫn đứng đè lên Cờ đích nên <code>màn hiện tại</code> nhảy vọt lên <b>${lvlState.man}</b>!</span>`;
  } else if (mode === 'resetScore') {
    lvlState.man = Math.min(3, lvlState.man + 1);
    lvlState.score = 0;
    lvlHero.style.left = '10%';
    lvlWave.textContent = '🐞 Đặt điểm = 0 trong QuaMan!';
    lvlWave.classList.add('show');
    renderLvlHud(true, false);
    lvlFeedback.innerHTML = '<span style="color:#dc2626;">🐞 Đặt nhầm <code>đặt [điểm] thành 0</code> trong <code>khi nhận [QuaMan]</code> khiến người chơi mất sạch điểm của màn trước!</span>';
  }
}
document.getElementById('btnLvlOk').addEventListener('click', e => { e.stopPropagation(); runLvlPass('ok'); });
document.getElementById('btnLvlNoMove').addEventListener('click', e => { e.stopPropagation(); runLvlPass('noMove'); });
document.getElementById('btnLvlResetScore').addEventListener('click', e => { e.stopPropagation(); runLvlPass('resetScore'); });
document.getElementById('btnLvlFlag').addEventListener('click', e => { e.stopPropagation(); resetLvlLab(); });
/* ===== SLIDE 6: LAB 2 — CÂN BẰNG ĐỘ KHÓ TĂNG DẦN ===== */
const DIFF_CONFIGS = {
  m1: {
    plats: '2 bệ gần', enemies: '0 con', rule: 'Không',
    b3: false, b4: false, pit: false, sprites: '',
    msg: '<span style="color:#15803d;">🌱 <b>Màn 1 (Dễ):</b> 2 bệ gần nhau, 0 kẻ địch. Người chơi mới vào làm quen nút nhảy, không sợ thua ngay!</span>'
  },
  m2: {
    plats: '3 bệ xa', enemies: '1 con (tốc 3)', rule: '+1 vực sâu',
    b3: true, b4: false, pit: true, sprites: '👾',
    msg: '<span style="color:#0284c7;">⚡ <b>Màn 2 (Vừa):</b> Chỉ thêm đúng 2 con số cụ thể: <b>+1 vực sâu</b> và <b>+1 kẻ địch</b> tốc độ 3. Thử thách vừa sức!</span>'
  },
  m3: {
    plats: '4 bệ', enemies: '1 con (tốc 6)', rule: '⏱️ 60 giây',
    b3: true, b4: true, pit: true, sprites: '👾⚡',
    msg: '<span style="color:#7c3aed;">🔥 <b>Màn 3 (Khó):</b> Kết hợp <b>4 bệ + vực sâu + địch tốc độ 6 + đếm ngược 60 giây</b>. Màn cuối gay cấn!</span>'
  },
  bad: {
    plats: '4 bệ + vực', enemies: '8 con (tốc 15!)', rule: '⏱️ Chỉ 5s!',
    b3: true, b4: true, pit: true, sprites: '👾👾👾👾👾',
    msg: '<span style="color:#dc2626;">❌ <b>Thiết kế lỗi:</b> Tăng đột ngột 8 kẻ địch tốc độ 15 ngay ở Màn 2 làm người chơi thua liên tục và bỏ cuộc!</span>'
  }
};
const diffPlats = document.getElementById('diffPlats');
const diffEnemies = document.getElementById('diffEnemies');
const diffRule = document.getElementById('diffRule');
const diffB3 = document.getElementById('diffB3');
const diffB4 = document.getElementById('diffB4');
const diffPit = document.getElementById('diffPit');
const diffEnemySprite = document.getElementById('diffEnemySprite');
const diffFeedback = document.getElementById('diffFeedback');
function selectDiffMode(key) {
  const cfg = DIFF_CONFIGS[key];
  document.querySelectorAll('#diffLab .pick').forEach(b => b.classList.toggle('active', b.dataset.diff === key));
  diffPlats.textContent = cfg.plats;
  diffEnemies.textContent = cfg.enemies;
  diffRule.textContent = cfg.rule;
  diffB3.style.display = cfg.b3 ? 'block' : 'none';
  diffB4.style.display = cfg.b4 ? 'block' : 'none';
  diffPit.style.display = cfg.pit ? 'flex' : 'none';
  diffEnemySprite.textContent = cfg.sprites;
  diffFeedback.innerHTML = cfg.msg;
}
document.querySelectorAll('#diffLab .pick').forEach(btn => {
  btn.addEventListener('click', e => { e.stopPropagation(); selectDiffMode(btn.dataset.diff); });
});
selectDiffMode('m1');
/* ===== SLIDE 7: LAB 3 — ROBOT VƯỢT CHƯỚNG NGẠI VẬT (3 MÀN) ===== */
const ROB_GOALS = ['Tới cờ 🏁', 'Rơi ≤ 2 lần', 'Trong 60 giây'];
const ROB_HAZARDS = ['🧱', '🕳️🧱', '🕳️👾⏱️'];
const robLvlEl = document.getElementById('robLvl');
const robLivesEl = document.getElementById('robLives');
const robGoalText = document.getElementById('robGoalText');
const robTrack = document.getElementById('robTrack');
const robBot = document.getElementById('robBot');
const robHazard = document.getElementById('robHazard');
const robBanner = document.getElementById('robBanner');
const robLog = document.getElementById('robLog');
const robFeedback = document.getElementById('robFeedback');
const btnRobPass = document.getElementById('btnRobPass');
const btnRobFail = document.getElementById('btnRobFail');
let robState = { lvl: 1, lives: 3, over: false };
function renderRobLab() {
  robLvlEl.textContent = robState.lvl;
  robLivesEl.textContent = robState.lives;
  robGoalText.textContent = ROB_GOALS[robState.lvl - 1];
  robHazard.textContent = ROB_HAZARDS[robState.lvl - 1];
  robTrack.className = 'rob-track' + (robState.lvl === 2 ? ' m2' : robState.lvl === 3 ? ' m3' : '');
  btnRobPass.disabled = robState.over;
  btnRobFail.disabled = robState.over;
}
async function passRobLevel() {
  if (robState.over) return;
  btnRobPass.disabled = true; btnRobFail.disabled = true;
  robBot.style.left = '80%';
  await sleep(300);
  if (robState.lvl < 3) {
    robState.lvl++;
    robBot.style.left = '10%';
    renderRobLab();
    robLog.textContent = `📢 Qua Màn ${robState.lvl}! Giữ nguyên ${robState.lives} mạng chung.`;
    robFeedback.innerHTML = `<span style="color:#15803d;">🎉 Đã vượt Màn ${robState.lvl - 1}! Chuyển sang <b>Màn ${robState.lvl}</b> với thử thách mới!</span>`;
  } else {
    robState.over = true;
    robTrack.style.display = 'none';
    robBanner.className = 'rob-banner show win';
    robBanner.textContent = `🏆 CHIẾN THẮNG CHUNG CUỘC! Vượt đủ 3 màn (còn ${robState.lives} mạng)!`;
    robLog.textContent = '📢 phát tin ThangChungCuoc → dừng lại [tất cả].';
    robFeedback.innerHTML = '<span style="color:#15803d;">🌟 Hoàn thành xuất sắc cả 3 màn của "Robot vượt chướng ngại vật"!</span>';
    renderRobLab();
  }
}
function failRobAttempt() {
  if (robState.over) return;
  robState.lives--;
  bumpEl(robLivesEl);
  if (robState.lives <= 0) {
    robState.over = true;
    robTrack.style.display = 'none';
    robBanner.className = 'rob-banner show lose';
    robBanner.textContent = `💥 GAME OVER — Hết sạch 3 mạng ở Màn ${robState.lvl}!`;
    robLog.textContent = '📢 mạng = 0 → phát tin ThuaCuoc → dừng lại [tất cả].';
    robFeedback.innerHTML = '<span style="color:#dc2626;">💀 Vì 3 mạng dùng chung cho cả game, khi <code>mạng = 0</code> ở bất kỳ màn nào là Thua chung cuộc!</span>';
  } else {
    robBot.style.left = '10%';
    robLog.textContent = `⚠️ Rơi vực ở Màn ${robState.lvl}! Còn ${robState.lives} mạng chung — thử lại từ đầu Màn ${robState.lvl}.`;
    robFeedback.innerHTML = `<span style="color:#b45309;">⚡ Mất 1 mạng (còn <b>${robState.lives} mạng</b>). Robot quay về vạch xuất phát của Màn ${robState.lvl}!</span>`;
  }
  renderRobLab();
}
function resetRobLab() {
  robState = { lvl: 1, lives: 3, over: false };
  robTrack.style.display = '';
  robBanner.className = 'rob-banner';
  robBot.style.left = '10%';
  robLog.textContent = '📮 Đang ở Màn 1 (Dễ): 2 bệ gần, không có địch.';
  robFeedback.textContent = 'Thử vượt cả 3 màn để Thắng chung cuộc, hoặc thử mất hết 3 mạng xem chuyện gì xảy ra!';
  renderRobLab();
}
btnRobPass.addEventListener('click', e => { e.stopPropagation(); passRobLevel(); });
btnRobFail.addEventListener('click', e => { e.stopPropagation(); failRobAttempt(); });
document.getElementById('btnRobReset').addEventListener('click', e => { e.stopPropagation(); resetRobLab(); });
renderRobLab();
/* ===== SLIDE 10: MÁY GỢI Ý Ý TƯỞNG 3 GUỒNG ===== */
const ideaReels = [
  ['🤖 Robot vượt bệ', '🐱 Mèo săn kho báu', '🧙 Phù thủy vẽ phép', '🚀 Phi hành gia né sao', '🦊 Cáo giải đố cổ đại'],
  ['🏃 Trọng lực & Bệ', '📋 Danh sách (List)', '🎨 Hiệu ứng & Bút vẽ'],
  ['🕳️ Thêm vực & địch', '⏱️ Thêm đồng hồ 60s', '⚡ Tăng tốc & thu nhỏ bệ', '🔑 Nhặt đủ 3 chìa khóa']
];
const IDEA_SPIN_MS = 850, IDEA_STAGGER_MS = 320, IDEA_TICK_MS = 80;
const btnIdeaSpin = document.getElementById('btnIdeaSpin');
const ideaBanner = document.getElementById('ideaBanner');
const ideaReelEls = [0, 1, 2].map(i => document.getElementById('ideaReel' + i));
function spinIdeaReel(reelIdx, stopAfterMs) {
  const el = ideaReelEls[reelIdx];
  const valEl = el.querySelector('.story-reel-val');
  el.classList.remove('landed');
  el.classList.add('spinning');
  const ticker = setInterval(() => { valEl.textContent = pickRandom(ideaReels[reelIdx]); }, IDEA_TICK_MS);
  return new Promise(resolve => setTimeout(() => {
    clearInterval(ticker);
    const finalVal = pickRandom(ideaReels[reelIdx]);
    valEl.textContent = finalVal;
    el.classList.remove('spinning');
    el.classList.add('landed');
    resolve(finalVal);
  }, stopAfterMs));
}
btnIdeaSpin.addEventListener('click', async e => {
  e.stopPropagation();
  btnIdeaSpin.disabled = true;
  const [hero, tech, diff] = await Promise.all(ideaReelEls.map((_, i) => spinIdeaReel(i, IDEA_SPIN_MS + i * IDEA_STAGGER_MS)));
  ideaBanner.innerHTML = `<strong>Ý tưởng:</strong> ${hero} · <strong>Kỹ thuật T5:</strong> ${tech} · <strong>Tăng độ khó:</strong> ${diff}!`;
  btnIdeaSpin.disabled = false;
});
/* ===== SLIDE 12: CÂU HỎI PHẢN BIỆN CẶP ĐÔI & CHECKLIST ===== */
const PEER_PROMPTS = [
  '🗣️ <b>Hỏi bạn:</b> <em>"Màn 3 của bạn có thực sự khó hơn Màn 2 không? Khó hơn ở CON SỐ cụ thể nào?"</em><br><span style="color:#15803d;">👉 Nếu bạn chưa ghi số cụ thể, nhắc bạn ghi rõ: thêm mấy địch, tốc độ mấy, bao nhiêu giây!</span>',
  '🗣️ <b>Hỏi bạn:</b> <em>"Nếu người chơi mất mạng ở Màn 2, họ thử lại ở Màn 2 hay phải quay về Màn 1? Khi hết sạch 3 mạng thì sao?"</em><br><span style="color:#0284c7;">👉 Giúp bạn chốt rõ luật 3 mạng dùng chung cả game!</span>',
  '🗣️ <b>Hỏi bạn:</b> <em>"Kỹ thuật nâng cao Tháng 5 bạn chọn xuất hiện ở màn nào? Làm 3 màn này trong 4 tuần có vừa sức không?"</em><br><span style="color:#7c3aed;">👉 Nếu quá dài, khuyên bạn gọn lại thành 2–3 màn thật mượt!</span>'
];
const peerFeedback = document.getElementById('peerFeedback');
function selectPeerPrompt(idx) {
  document.querySelectorAll('#peerLab .btn-anim').forEach((b, i) => b.classList.toggle('active', i === idx));
  peerFeedback.innerHTML = PEER_PROMPTS[idx];
}
document.querySelectorAll('#peerLab .btn-anim').forEach(btn => {
  btn.addEventListener('click', e => { e.stopPropagation(); selectPeerPrompt(Number(btn.dataset.peer)); });
});
selectPeerPrompt(0);
const finalItems = document.querySelectorAll('#finalChecklist li');
const checkFill = document.getElementById('checkFill');
const checkStatus = document.getElementById('checkStatus');
function renderChecklist() {
  const done = document.querySelectorAll('#finalChecklist li.checked').length;
  checkFill.style.width = (done / finalItems.length) * 100 + '%';
  checkStatus.textContent = done === finalItems.length
    ? '🎉 Xuất sắc! Bản thiết kế game nhiều màn đã sẵn sàng cho Buổi 42!'
    : `${done} / ${finalItems.length} mục hoàn thành`;
}
finalItems.forEach(li => {
  li.addEventListener('click', e => { e.stopPropagation(); li.classList.toggle('checked'); renderChecklist(); });
});
renderChecklist();
