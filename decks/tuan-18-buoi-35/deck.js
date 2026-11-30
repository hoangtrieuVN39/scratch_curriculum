/* LAB 1: SO SÁNH RƠI ĐỀU VS RƠI TRỌNG LỰC */
const spriteA = document.getElementById('spriteA');
const spriteB = document.getElementById('spriteB');
const statsA = document.getElementById('statsA');
const statsB = document.getElementById('statsB');
const fallFeedback = document.getElementById('fallFeedback');
const btnFallStart = document.getElementById('btnFallStart');
const btnFallReset = document.getElementById('btnFallReset');
let fallTimer = null;
const TOP_PX = 56, GROUND_PX = 160;
let posA = TOP_PX, posB = TOP_PX;
let yA = 150, yB = 150, vyB = 0;
let fallRunning = false;
function resetFall() {
  if (fallTimer) { clearInterval(fallTimer); fallTimer = null; }
  fallRunning = false;
  posA = TOP_PX; posB = TOP_PX;
  yA = 150; yB = 150; vyB = 0;
  spriteA.style.top = posA + 'px';
  spriteB.style.top = posB + 'px';
  statsA.textContent = 'y: 150 | Tốc độ: -4';
  statsB.textContent = 'y: 150 | vy: 0';
  fallFeedback.textContent = 'Bấm "Thả đồng thời cả 2" để quan sát cuộc đua rơi tự do!';
  btnFallStart.disabled = false;
}
function startFall() {
  if (fallRunning) return;
  fallRunning = true;
  btnFallStart.disabled = true;
  fallFeedback.textContent = 'Đang rơi! Quan sát quả táo B tăng tốc dần vùn vụt...';
  let reachedA = false, reachedB = false;

  fallTimer = setInterval(() => {
    // Sprite A: Rơi đều -4 px mỗi tick
    if (!reachedA) {
      posA += 2.2;
      yA = Math.max(-120, Math.round(yA - 4));
      if (posA >= GROUND_PX) { posA = GROUND_PX; yA = -120; reachedA = true; }
      spriteA.style.top = posA + 'px';
      statsA.textContent = `y: ${yA} | Tốc độ: -4`;
    }
    // Sprite B: Trọng lực vy = vy - 1
    if (!reachedB) {
      vyB -= 0.6;
      posB += Math.abs(vyB) * 0.9;
      yB = Math.max(-120, Math.round(yB + vyB * 2));
      if (posB >= GROUND_PX) { posB = GROUND_PX; yB = -120; vyB = 0; reachedB = true; }
      spriteB.style.top = posB + 'px';
      statsB.textContent = `y: ${yB} | vy: ${Math.round(vyB)}`;
    }
    if (reachedA && reachedB) {
      clearInterval(fallTimer);
      fallTimer = null;
      fallFeedback.innerHTML = '<span style="color:#15803d;">🎉 Táo 🍎 chạm đất trước! Ban đầu rơi chậm, nhưng càng về sau càng tăng tốc vượt hẳn hộp gỗ 📦. Đúng như ngoài đời thật!</span>';
    }
  }, 45);
}
btnFallStart.addEventListener('click', e => { e.stopPropagation(); startFall(); });
btnFallReset.addEventListener('click', e => { e.stopPropagation(); resetFall(); });
/* LAB 2: MÔ PHỎNG NHẢY & TIẾP ĐẤT */
const jumpChar = document.getElementById('jumpChar');
const jumpPosY = document.getElementById('jumpPosY');
const jumpVelY = document.getElementById('jumpVelY');
const jumpState = document.getElementById('jumpState');
const jumpAlert = document.getElementById('jumpAlert');
const jumpFeedback = document.getElementById('jumpFeedback');
const btnToggleProtect = document.getElementById('btnToggleProtect');
const btnJumpAction = document.getElementById('btnJumpAction');
const btnSpamAction = document.getElementById('btnSpamAction');
let jumpProtected = true;
let jBottom = 18; // 18px tương ứng y = -120
let jVelY = 0;
let jLoop = null;
btnToggleProtect.addEventListener('click', e => {
  e.stopPropagation();
  jumpProtected = !jumpProtected;
  btnToggleProtect.textContent = jumpProtected ? 'Đang BẬT 🛡️' : 'Đang TẮT ❌';
  btnToggleProtect.style.borderColor = jumpProtected ? '#22c55e' : '#ef4444';
  btnToggleProtect.style.background = jumpProtected ? '#f0fdf4' : '#fef2f2';
});
function doJump(force = false) {
  const onGround = jBottom <= 18;
  if (jumpProtected && !onGround && !force) {
    jumpFeedback.textContent = '🛡️ Khóa bảo vệ: Không thể nhảy khi đang ở giữa không trung!';
    return;
  }
  if (!jumpProtected && !onGround) {
    jumpAlert.classList.add('show');
    setTimeout(() => jumpAlert.classList.remove('show'), 700);
    jumpFeedback.innerHTML = '<span style="color:#b91c1c;">🐞 Lỗi: Chú mèo nhảy giữa không trung và bay vút lên trời!</span>';
  } else {
    jumpFeedback.textContent = '🦘 Bật nhảy! vy = 12 ➡️ giảm dần về 0 rồi rơi xuống.';
  }
  jVelY = 12;
  if (!jLoop) {
    jLoop = setInterval(() => {
      jVelY -= 0.8;
      jBottom += jVelY * 3.5;
      if (jBottom <= 18) {
        jBottom = 18;
        jVelY = 0;
        clearInterval(jLoop);
        jLoop = null;
        jumpState.textContent = 'Đang trên đất';
        jumpFeedback.innerHTML = '<span style="color:#15803d;">🛬 Tiếp đất an toàn! y = -120, vy = 0.</span>';
      } else {
        jumpState.textContent = jVelY > 0 ? 'Đang bay lên ⬆️' : (jVelY === 0 ? 'Đỉnh nhảy 🌟' : 'Đang rơi xuống ⬇️');
      }
      jumpChar.style.bottom = Math.min(220, Math.max(18, jBottom)) + 'px';
      jumpPosY.textContent = Math.round(-120 + (jBottom - 18) * 1.2);
      jumpVelY.textContent = Math.round(jVelY);
    }, 40);
  }
}
btnJumpAction.addEventListener('click', e => { e.stopPropagation(); doJump(); });
btnSpamAction.addEventListener('click', e => {
  e.stopPropagation();
  if (!jumpProtected) {
    doJump(true);
    setTimeout(() => doJump(true), 150);
    setTimeout(() => doJump(true), 300);
  } else {
    doJump();
    jumpFeedback.innerHTML = '<span style="color:#15803d;">🛡️ Có điều kiện <code>y = -120</code>, dù spam bấm nhiều lần chú mèo vẫn chỉ nhảy khi đã chạm đất!</span>';
  }
});
/* LAB 3: BA THẾ GIỚI TRỌNG LỰC */
const worldStage = document.getElementById('worldStage');
const worldTitleTag = document.getElementById('worldTitleTag');
const worldChar = document.getElementById('worldChar');
const worldFeedback = document.getElementById('worldFeedback');
const btnWorldMoon = document.getElementById('btnWorldMoon');
const btnWorldEarth = document.getElementById('btnWorldEarth');
const btnWorldJupiter = document.getElementById('btnWorldJupiter');
const btnWorldJump = document.getElementById('btnWorldJump');
const btnWorldReset = document.getElementById('btnWorldReset');
const WORLDS = {
  moon: { name: '🌕 Mặt Trăng', grav: 0.25, jumpPower: 9, class: 'moon', desc: 'Trọng lực Mặt Trăng (-0.3): Rơi cực chậm, nhảy cao bay bổng!' },
  earth: { name: '🌍 Trái Đất', grav: 0.9, jumpPower: 12, class: 'earth', desc: 'Trọng lực Trái Đất (-1.0): Cân bằng tự nhiên, rơi vừa vặn.' },
  jupiter: { name: '🪐 Sao Mộc', grav: 2.2, jumpPower: 12, class: 'jupiter', desc: 'Trọng lực Sao Mộc (-2.5): Nặng nề, vừa nhấc chân lên đã bị kéo uỵch xuống!' }
};
let currentWorld = 'earth';
let wBottom = 16, wVel = 0, wTimer = null;
function setWorld(key) {
  if (wTimer) { clearInterval(wTimer); wTimer = null; }
  currentWorld = key;
  wBottom = 16; wVel = 0;
  worldChar.style.bottom = '16px';
  worldStage.className = `world-stage ${WORLDS[key].class}`;
  worldTitleTag.textContent = WORLDS[key].name;
  worldFeedback.textContent = WORLDS[key].desc;
  [btnWorldMoon, btnWorldEarth, btnWorldJupiter].forEach(b => b.classList.remove('active'));
  if (key === 'moon') btnWorldMoon.classList.add('active');
  if (key === 'earth') btnWorldEarth.classList.add('active');
  if (key === 'jupiter') btnWorldJupiter.classList.add('active');
}
btnWorldMoon.addEventListener('click', e => { e.stopPropagation(); setWorld('moon'); });
btnWorldEarth.addEventListener('click', e => { e.stopPropagation(); setWorld('earth'); });
btnWorldJupiter.addEventListener('click', e => { e.stopPropagation(); setWorld('jupiter'); });
function jumpWorld() {
  if (wTimer) return;
  const w = WORLDS[currentWorld];
  wVel = w.jumpPower;
  btnWorldJump.disabled = true;
  wTimer = setInterval(() => {
    wVel -= w.grav;
    wBottom += wVel * 3;
    if (wBottom <= 16) {
      wBottom = 16;
      wVel = 0;
      clearInterval(wTimer);
      wTimer = null;
      btnWorldJump.disabled = false;
      worldFeedback.innerHTML = `<span style="color:#15803d;">🛬 Đã tiếp đất ở ${w.name}!</span>`;
    }
    worldChar.style.bottom = Math.max(16, wBottom) + 'px';
  }, 40);
}
btnWorldJump.addEventListener('click', e => { e.stopPropagation(); jumpWorld(); });
btnWorldReset.addEventListener('click', e => { e.stopPropagation(); setWorld(currentWorld); });
/* CHECKLIST RÀ SOÁT */
const finalItems = document.querySelectorAll('#finalChecklist li');
const checkFill = document.getElementById('checkFill');
const checkStatus = document.getElementById('checkStatus');
function renderChecklist() {
  const done = document.querySelectorAll('#finalChecklist li.checked').length;
  checkFill.style.width = (done / finalItems.length) * 100 + '%';
  checkStatus.textContent = done === finalItems.length ? '🎉 Tuyệt vời! Hai dự án đã hoàn thành xuất sắc!' : `${done} / ${finalItems.length} mục hoàn thành`;
}
finalItems.forEach(li => {
  li.addEventListener('click', e => { e.stopPropagation(); li.classList.toggle('checked'); renderChecklist(); });
});
renderChecklist();
