(() => {
  const TARGET_X = 150, TARGET_Y = 70, GLIDE_MS = 1000, STEP_X = 80;
  const teleportSprite = document.getElementById('teleportSprite');
  const teleportFeedback = document.getElementById('teleportFeedback');
  const changeSprite = document.getElementById('changeSprite');
  const changeFeedback = document.getElementById('changeFeedback');
  const teleportGuard = createRunGuard();
  const changeGuard = createRunGuard();
  const setPos = (el, x) => { if (el) el.style.transform = `translateX(${x}px)`; };
  onClick('btnTeleport', () => { teleportGuard.next(); setPos(teleportSprite, 110); teleportFeedback.textContent = 'Đi tới điểm: sprite nhảy ngay tới đích, không thấy đường bay.'; });
  onClick('btnGlide', async () => { const run = teleportGuard.next(); setPos(teleportSprite, 0); teleportFeedback.textContent = 'Lướt trong 1 giây: sprite đang đi dần tới tọa độ đích…'; await sleep(GLIDE_MS); if (!teleportGuard.alive(run)) return; setPos(teleportSprite, 110); teleportFeedback.textContent = `Đã lướt tới (${TARGET_X}, ${TARGET_Y}); em nhìn thấy cả đường đi.`; });
  onClick('btnTeleportReset', () => { teleportGuard.next(); setPos(teleportSprite, 0); teleportFeedback.textContent = 'Đã làm lại: sprite trở về gốc.'; });
  let x = 0;
  const renderX = () => { setPos(changeSprite, x); const axis = document.querySelector('#changeStage .lab-axis'); if (axis) axis.textContent = `x = ${x}`; };
  onClick('btnChangePlus', async () => { const run = changeGuard.next(); await sleep(180); if (!changeGuard.alive(run)) return; x += STEP_X; renderX(); changeFeedback.textContent = `X tăng thêm ${STEP_X}: sprite dịch từ vị trí hiện tại.`; });
  onClick('btnChangeMinus', async () => { const run = changeGuard.next(); await sleep(180); if (!changeGuard.alive(run)) return; x -= STEP_X; renderX(); changeFeedback.textContent = `X giảm ${STEP_X}: sprite đi sang trái từ vị trí hiện tại.`; });
  onClick('btnChangeReset', () => { changeGuard.next(); x = 0; renderX(); changeFeedback.textContent = 'Đã làm lại: x trở về 0.'; });
})();