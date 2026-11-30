function setActive(buttons, activeBtn) { buttons.forEach(b => b.classList.toggle('active', b === activeBtn)); }
/* ===== KHỞI ĐỘNG: GAME LAB "GIA VỊ HIỆU ỨNG" ===== */
const FX_BASE_APPEAL = 10;
const FX_FEATURE_APPEAL = 22.5;
const FX_STEP_MS = 35;
const fxGame = document.getElementById('fxGame');
const fxTag = document.getElementById('fxTag');
const btnFxPlay = document.getElementById('btnFxPlay');
const meterFill = document.getElementById('meterFill');
const meterValue = document.getElementById('meterValue');
const gameFeedback = document.getElementById('gameFeedback');
const fxFeatures = { grow: false, trail: false, flash: false, fade: false };
let fxRunId = 0;
const fxHero = document.createElement('div');
fxHero.className = 'fx-hero';
fxHero.innerHTML = '<span>🧑‍🚀</span>';
const fxStar = document.createElement('div');
fxStar.className = 'fx-item';
fxStar.style.left = '54%';
fxStar.textContent = '⭐';
const fxMeteor = document.createElement('div');
fxMeteor.className = 'fx-item';
fxMeteor.style.left = '84%';
fxMeteor.textContent = '☄️';
fxGame.appendChild(fxStar);
fxGame.appendChild(fxMeteor);
fxGame.appendChild(fxHero);
function clearFxTrails() {
  fxGame.querySelectorAll('.fx-trail-dot').forEach(el => el.remove());
}
function updateFxMeter() {
  const count = Object.values(fxFeatures).filter(Boolean).length;
  const appeal = Math.round(FX_BASE_APPEAL + count * FX_FEATURE_APPEAL);
  meterFill.style.width = appeal + '%';
  meterValue.textContent = appeal + '%';
  document.querySelectorAll('#gameLab .sw').forEach(sw => {
    sw.classList.toggle('on', fxFeatures[sw.dataset.feature]);
  });
  if (count === 0) {
    gameFeedback.textContent = 'Game đang "để mộc": hiện ra phụt một cái, biến mất cũng phụt một cái. Bật thử từng gia vị nhé!';
  } else if (count < 4) {
    gameFeedback.innerHTML = `<span style="color:#0284c7;">✨ Đã bật <b>${count}/4</b> gia vị (${appeal}%). Bấm "▶️ Chạy cảnh" để xem sự khác biệt!</span>`;
  } else {
    gameFeedback.innerHTML = '<span style="color:#15803d;">🌟 Đủ 4 gia vị (100%)! Game trông mượt mà và chuyên nghiệp hơn hẳn dù luật chơi không đổi!</span>';
  }
}
async function runFxScene() {
  const runId = ++fxRunId;
  clearFxTrails();
  fxStar.style.opacity = '1';
  fxHero.style.filter = 'none';
  fxHero.style.opacity = '1';
  fxHero.style.left = '16%';

  // 1. Xuất hiện
  if (fxFeatures.grow) {
    fxTag.textContent = '🌱 Đang phóng to dần từ 10% lên 100%...';
    for (let s = 10; s <= 100; s += 10) {
      fxHero.style.transform = `translate(-50%, -50%) scale(${s / 100})`;
      await sleep(FX_STEP_MS);
      if (runId !== fxRunId) return;
    }
  } else {
    fxHero.style.transform = 'translate(-50%, -50%) scale(1)';
    fxTag.textContent = '😐 Hiện ra "phụt" một cái (không phóng to dần)';
    await sleep(220);
    if (runId !== fxRunId) return;
  }

  // 2. Bay qua nhặt sao tới thiên thạch
  fxTag.textContent = fxFeatures.trail ? '🌈 Đang bay và để lại vệt cầu vồng...' : '🚀 Đang bay (chưa có vệt sáng)...';
  let hue = 0;
  for (let x = 16; x <= 82; x += 3) {
    fxHero.style.left = x + '%';
    if (fxFeatures.trail) {
      const dot = document.createElement('div');
      dot.className = 'fx-trail-dot';
      dot.style.left = (x - 2) + '%';
      dot.style.top = '52%';
      dot.style.color = `hsl(${hue}, 95%, 60%)`;
      dot.style.background = `hsl(${hue}, 95%, 60%)`;
      fxGame.appendChild(dot);
      hue = (hue + 28) % 360;
    }
    if (x >= 52 && fxStar.style.opacity !== '0') {
      fxStar.style.opacity = '0';
      if (fxFeatures.flash) {
        fxTag.textContent = '🎨 Nhặt sao! Đổi hiệu ứng màu lấp lánh!';
      }
    }
    if (fxFeatures.flash && x >= 52 && x <= 74) {
      fxHero.style.filter = `hue-rotate(${(x - 52) * 25}deg) saturate(1.8)`;
    } else {
      fxHero.style.filter = 'none';
    }
    await sleep(FX_STEP_MS);
    if (runId !== fxRunId) return;
  }

  // 3. Va thiên thạch -> biến mất
  if (fxFeatures.fade) {
    fxTag.textContent = '👻 Va thiên thạch! Hiệu ứng bóng ma tăng dần 0 → 100...';
    for (let g = 10; g <= 100; g += 10) {
      fxHero.style.opacity = String(1 - g / 100);
      await sleep(FX_STEP_MS);
      if (runId !== fxRunId) return;
    }
    fxTag.textContent = '✅ Đã mờ dần rồi biến mất mượt mà!';
  } else {
    fxHero.style.opacity = '0';
    fxTag.textContent = '💥 Va thiên thạch! Biến mất "phụt" ngay lập tức!';
  }
}
document.querySelectorAll('#gameLab .sw').forEach(sw => {
  sw.addEventListener('click', e => {
    e.stopPropagation();
    const k = sw.dataset.feature;
    fxFeatures[k] = !fxFeatures[k];
    updateFxMeter();
    runFxScene();
  });
});
btnFxPlay.addEventListener('click', e => { e.stopPropagation(); runFxScene(); });
updateFxMeter();
/* ===== LAB 1 (Slide 5): HIỆU ỨNG BÓNG MA & HỒI SINH ===== */
const FADE_STEPS = 20;
const FADE_STEP_GHOST = 5;
const FADE_WAIT_MS = 45;
const fadeSprite = document.getElementById('fadeSprite');
const fadeOutline = document.getElementById('fadeOutline');
const fadeGhostEl = document.getElementById('fadeGhost');
const fadeShownEl = document.getElementById('fadeShown');
const fadeBar = document.getElementById('fadeBar');
const fadeFeedback = document.getElementById('fadeFeedback');
const btnFadeOk = document.getElementById('btnFadeOk');
const btnFadeBad = document.getElementById('btnFadeBad');
const btnReviveBad = document.getElementById('btnReviveBad');
const btnReviveOk = document.getElementById('btnReviveOk');
const btnFadeFlag = document.getElementById('btnFadeFlag');
let fadeGhost = 0, fadeShown = true, fadeRunId = 0;
function renderFadeState() {
  fadeGhostEl.textContent = String(fadeGhost);
  fadeBar.style.width = fadeGhost + '%';
  fadeShownEl.textContent = fadeShown ? 'hiện' : 'ẩn';
  fadeShownEl.className = fadeShown && fadeGhost < 100 ? 'ok' : 'no';
  fadeSprite.classList.toggle('hidden-sprite', !fadeShown);
  fadeSprite.style.opacity = String(1 - fadeGhost / 100);
}
function resetFadeToStart() {
  fadeRunId++;
  fadeGhost = 0;
  fadeShown = true;
  fadeOutline.classList.remove('show');
  renderFadeState();
}
async function runFadeSmooth() {
  resetFadeToStart();
  const runId = fadeRunId;
  fadeFeedback.textContent = 'Đang chạy: lặp lại 20 → thay đổi bóng ma một lượng 5 + đợi 0.05 giây...';
  for (let i = 1; i <= FADE_STEPS; i++) {
    await sleep(FADE_WAIT_MS);
    if (runId !== fadeRunId) return;
    fadeGhost = i * FADE_STEP_GHOST;
    renderFadeState();
  }
  fadeShown = false;
  renderFadeState();
  fadeFeedback.innerHTML = '<span style="color:#15803d;">✅ Bóng ma tăng 0 → 100 qua 20 bước rồi mới <b>ẩn</b>. Giờ thử bấm <b>"🔁 Phím r: chỉ có hiện"</b> xem chuyện gì xảy ra!</span>';
}
function runFadeInstant() {
  resetFadeToStart();
  fadeGhost = 100;
  fadeShown = false;
  renderFadeState();
  fadeFeedback.innerHTML = '<span style="color:#dc2626;">❌ Không có vòng lặp <code>lặp lại</code> nên bóng ma nhảy thẳng lên 100 và <code>ẩn</code> ngay trong 1 khung hình — biến mất "phụt" một cái!</span>';
}
function runReviveBad() {
  fadeRunId++;
  // Nếu chưa ẩn/mờ thì đưa về trạng thái vừa thua xong để thấy rõ lỗi
  if (fadeGhost < 100) fadeGhost = 100;
  fadeShown = true;
  fadeOutline.classList.add('show');
  renderFadeState();
  fadeFeedback.innerHTML = '<span style="color:#dc2626;">👻 Bẫy! Đã gọi <code>hiện</code> nhưng <b>bóng ma vẫn bằng 100</b> nên mèo hoàn toàn trong suốt! Phím <code>r</code> không tự xóa hiệu ứng như cờ xanh.</span>';
}
function runReviveOk() {
  fadeRunId++;
  fadeGhost = 0;
  fadeShown = true;
  fadeOutline.classList.remove('show');
  renderFadeState();
  fadeFeedback.innerHTML = '<span style="color:#15803d;">🎉 Đã gọi <code>bỏ các hiệu ứng đồ họa</code> (bóng ma về 0) rồi <code>hiện</code> — mèo hiện rõ trở lại!</span>';
}
function runFadeGreenFlag() {
  resetFadeToStart();
  fadeFeedback.innerHTML = '<span style="color:#0284c7;">🏳️ Bấm cờ xanh: Scratch tự xóa hiệu ứng (bóng ma về 0), và kịch bản cờ xanh gọi <code>hiện</code> nên mèo xuất hiện rõ ràng.</span>';
}
btnFadeOk.addEventListener('click', e => { e.stopPropagation(); runFadeSmooth(); });
btnFadeBad.addEventListener('click', e => { e.stopPropagation(); runFadeInstant(); });
btnReviveBad.addEventListener('click', e => { e.stopPropagation(); runReviveBad(); });
btnReviveOk.addEventListener('click', e => { e.stopPropagation(); runReviveOk(); });
btnFadeFlag.addEventListener('click', e => { e.stopPropagation(); runFadeGreenFlag(); });
resetFadeToStart();
fadeFeedback.textContent = 'Bấm "✅ Mờ dần" hoặc "❌ Quên lặp lại", sau đó thử hồi sinh bằng phím r!';
/* ===== LAB 2 (Slide 6): PHÒNG THÍ NGHIỆM BÚT VẼ HÌNH HỌC ===== */
const PEN_CANVAS_W = 320;
const PEN_CANVAS_H = 240;
const PEN_STEP_DELAY_MS = 180;
const penBox = document.getElementById('penBox');
const penStateEl = document.getElementById('penState');
const penFeedback = document.getElementById('penFeedback');
const penCanvas = document.createElement('canvas');
penCanvas.width = PEN_CANVAS_W;
penCanvas.height = PEN_CANVAS_H;
penBox.appendChild(penCanvas);
const penCtx = penCanvas.getContext('2d');
const penCursor = document.createElement('div');
penCursor.style.cssText = 'position:absolute;font-size:1.25rem;transform:translate(-50%,-50%);pointer-events:none;z-index:4;transition:left 0.14s linear,top 0.14s linear;';
penCursor.textContent = '✏️';
penBox.appendChild(penCursor);
const SHAPES = {
  square:   { sides: 4, turn: 90,  len: 76, startX: -38, startY: 38,  color: '#ef4444', name: 'Hình vuông (4 cạnh × 90° = 360°)' },
  triangle: { sides: 3, turn: 120, len: 86, startX: -43, startY: -32, color: '#2563eb', name: 'Tam giác đều (3 cạnh × 120° = 360°)' },
  star:     { sides: 5, turn: 144, len: 96, startX: -48, startY: 16,  color: '#d97706', name: 'Ngôi sao 5 cánh (5 × 144° = 720° = 2 vòng)' },
  hex:      { sides: 6, turn: 60,  len: 48, startX: -24, startY: 42,  color: '#7c3aed', name: '🎉 Đáp án "Em đoán xem": Lục giác đều 6 cạnh (6 × 60° = 360°)!' }
};
let currentShapeKey = 'star';
let penRunId = 0;
function stageToCanvas(x, y) {
  return [PEN_CANVAS_W / 2 + x, PEN_CANVAS_H / 2 - y];
}
function movePenCursor(x, y) {
  const [cx, cy] = stageToCanvas(x, y);
  penCursor.style.left = (cx / PEN_CANVAS_W * 100) + '%';
  penCursor.style.top = (cy / PEN_CANVAS_H * 100) + '%';
}
function setPenHud(down) {
  penStateEl.textContent = down ? 'đặt xuống ✍️' : 'nhấc lên';
  penStateEl.className = down ? '' : 'no';
}
function clearPenCanvas() {
  penCtx.clearRect(0, 0, PEN_CANVAS_W, PEN_CANVAS_H);
}
async function drawShape(shapeKey, mode) {
  const runId = ++penRunId;
  currentShapeKey = shapeKey;
  document.querySelectorAll('#penLab .pick').forEach(b => b.classList.toggle('active', b.dataset.shape === shapeKey && mode === 'ok'));
  const cfg = SHAPES[shapeKey];
  const clearFirst = mode !== 'noClear';
  const penDown = mode !== 'noDown';
  const earlyDown = mode === 'early';

  if (clearFirst) clearPenCanvas();

  // Nếu không xóa, dịch nhẹ vị trí để học sinh thấy rõ hình mới chồng lệch lên hình cũ
  const offsetX = mode === 'noClear' ? 14 : 0;
  const offsetY = mode === 'noClear' ? -10 : 0;
  const targetX = cfg.startX + offsetX;
  const targetY = cfg.startY + offsetY;

  // Xuất phát từ góc dưới trái (-135, -90) để mô phỏng nhân vật đang đứng ở chỗ cũ
  let x = -135, y = -90;
  movePenCursor(x, y);

  if (earlyDown) {
    setPenHud(true);
    await sleep(120);
    if (runId !== penRunId) return;
    penCtx.strokeStyle = '#dc2626';
    penCtx.lineWidth = 3;
    penCtx.setLineDash([5, 4]);
    penCtx.beginPath();
    const [sx, sy] = stageToCanvas(x, y);
    const [tx, ty] = stageToCanvas(targetX, targetY);
    penCtx.moveTo(sx, sy);
    penCtx.lineTo(tx, ty);
    penCtx.stroke();
    penCtx.setLineDash([]);
  } else {
    setPenHud(false);
  }

  x = targetX; y = targetY;
  movePenCursor(x, y);
  await sleep(150);
  if (runId !== penRunId) return;

  setPenHud(penDown);
  let dir = 90; // Scratch: 90 = hướng sang phải (0 rad toán học)
  penCtx.strokeStyle = mode === 'noClear' ? '#0fbd8c' : cfg.color;
  penCtx.lineWidth = 3.5;
  penCtx.lineCap = 'round';

  for (let i = 0; i < cfg.sides; i++) {
    const rad = (90 - dir) * Math.PI / 180;
    const nx = x + cfg.len * Math.cos(rad);
    const ny = y + cfg.len * Math.sin(rad);
    if (penDown) {
      const [x1, y1] = stageToCanvas(x, y);
      const [x2, y2] = stageToCanvas(nx, ny);
      penCtx.beginPath();
      penCtx.moveTo(x1, y1);
      penCtx.lineTo(x2, y2);
      penCtx.stroke();
    }
    x = nx; y = ny;
    movePenCursor(x, y);
    dir = (dir + cfg.turn) % 360;
    await sleep(PEN_STEP_DELAY_MS);
    if (runId !== penRunId) return;
  }
  setPenHud(false);

  if (mode === 'ok') {
    penFeedback.innerHTML = `<span style="color:#15803d;">✅ <b>${cfg.name}</b> — Nhấc bút → đi tới điểm xuất phát → đặt bút → lặp lại!</span>`;
  } else if (mode === 'noDown') {
    penFeedback.innerHTML = '<span style="color:#dc2626;">🐞 Quên <code>đặt bút</code>: nhân vật vẫn chạy đủ các cạnh nhưng Sân khấu trắng trơn, không có nét vẽ nào!</span>';
  } else if (mode === 'early') {
    penFeedback.innerHTML = '<span style="color:#dc2626;">🐞 đặt bút <b>trước</b> khi <code>đi tới điểm</code>: bị dính một đường kẻ đỏ thừa từ chỗ đứng cũ tới chỗ bắt đầu!</span>';
  } else if (mode === 'noClear') {
    penFeedback.innerHTML = '<span style="color:#dc2626;">🐞 Quên <code>xóa tất cả</code> ở đầu cờ xanh: hình mới vẽ chồng đè lên hình cũ!</span>';
  }
}
document.querySelectorAll('#penLab .pick').forEach(btn => {
  btn.addEventListener('click', e => { e.stopPropagation(); drawShape(btn.dataset.shape, 'ok'); });
});
document.getElementById('btnPenNoDown').addEventListener('click', e => { e.stopPropagation(); drawShape(currentShapeKey, 'noDown'); });
document.getElementById('btnPenEarly').addEventListener('click', e => { e.stopPropagation(); drawShape(currentShapeKey, 'early'); });
document.getElementById('btnPenNoClear').addEventListener('click', e => { e.stopPropagation(); drawShape(currentShapeKey, 'noClear'); });
document.getElementById('btnPenReset').addEventListener('click', e => {
  e.stopPropagation();
  penRunId++;
  clearPenCanvas();
  movePenCursor(0, 0);
  setPenHud(false);
  penFeedback.textContent = 'Đã xóa sạch Sân khấu. Chọn một hình hoặc bấm thử các nút 🐞!';
});
drawShape('star', 'ok');
/* ===== LAB 3 (Slide 7): VỆT SÁNG CẦU VỒNG vs ĐÓNG DẤU ===== */
const trailBox = document.getElementById('trailBox');
const trailModeEl = document.getElementById('trailMode');
const trailFeedback = document.getElementById('trailFeedback');
const trailCanvas = document.createElement('canvas');
trailCanvas.width = PEN_CANVAS_W;
trailCanvas.height = PEN_CANVAS_H;
trailBox.appendChild(trailCanvas);
const trailCtx = trailCanvas.getContext('2d');
let trailMode = 'rainbow';
let trailPenColor = 0; // 0..100 như Scratch
let trailLastPt = null;
let trailRunId = 0;
const TRAIL_INFO = {
  rainbow: {
    label: 'bút cầu vồng',
    msg: '<span style="color:#15803d;">✅ <code>thay đổi [màu] của bút một lượng 5</code>: màu bút xoay vòng 0 → 100 tạo dải cầu vồng rực rỡ! (Rê chuột trên Sân khấu để vẽ thử)</span>'
  },
  randnum: {
    label: 'số 0..200 = xanh đen',
    msg: '<span style="color:#dc2626;">❌ <code>chọn bút màu (lấy ngẫu nhiên 0 đến 200)</code>: ô chọn màu hiểu số nguyên là mã RGB, nên 0..200 chỉ toàn màu đen và xanh dương đậm!</span>'
  },
  stampfx: {
    label: 'in hình + hiệu ứng màu',
    msg: '<span style="color:#15803d;">✅ Muốn <code>in hình</code> đổi màu, phải dùng <code>thay đổi hiệu ứng [màu] một lượng 10</code> của nhóm Hiển thị trước khi in hình!</span>'
  },
  stamppen: {
    label: 'in hình + màu bút (sai)',
    msg: '<span style="color:#dc2626;">❌ <code>in hình</code> in hình nhân vật chứ không dùng mực bút — đổi màu bút bao nhiêu thì các dấu in vẫn giữ nguyên một màu!</span>'
  }
};
function clearTrail() {
  trailCtx.clearRect(0, 0, PEN_CANVAS_W, PEN_CANVAS_H);
  trailLastPt = null;
}
function stepTrailAt(cx, cy) {
  trailPenColor = (trailPenColor + 5) % 100;
  const hue = Math.round(trailPenColor * 3.6);
  if (trailMode === 'rainbow' || trailMode === 'randnum') {
    trailCtx.lineWidth = 7;
    trailCtx.lineCap = 'round';
    if (trailMode === 'rainbow') {
      trailCtx.strokeStyle = `hsl(${hue}, 92%, 52%)`;
    } else {
      const blue = 50 + Math.floor(Math.random() * 150);
      trailCtx.strokeStyle = `rgb(0, 0, ${blue})`;
    }
    trailCtx.beginPath();
    if (trailLastPt) {
      trailCtx.moveTo(trailLastPt[0], trailLastPt[1]);
      trailCtx.lineTo(cx, cy);
    } else {
      trailCtx.moveTo(cx, cy);
      trailCtx.lineTo(cx + 0.5, cy + 0.5);
    }
    trailCtx.stroke();
    trailLastPt = [cx, cy];
  } else {
    // in hình
    trailCtx.save();
    trailCtx.font = '20px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
    trailCtx.textAlign = 'center';
    trailCtx.textBaseline = 'middle';
    if (trailMode === 'stampfx') {
      trailCtx.filter = `hue-rotate(${hue}deg) saturate(1.8)`;
    } else {
      trailCtx.filter = 'none';
    }
    trailCtx.fillText('🚀', cx, cy);
    trailCtx.restore();
  }
}
async function autoDrawTrail(mode) {
  const runId = ++trailRunId;
  trailMode = mode;
  document.querySelectorAll('#trailLab .pick').forEach(b => b.classList.toggle('active', b.dataset.trail === mode));
  trailModeEl.textContent = TRAIL_INFO[mode].label;
  trailFeedback.innerHTML = TRAIL_INFO[mode].msg;
  clearTrail();
  const STEPS = 28;
  for (let i = 0; i <= STEPS; i++) {
    const t = i / STEPS;
    const cx = 36 + t * (PEN_CANVAS_W - 72);
    const cy = PEN_CANVAS_H / 2 + Math.sin(t * Math.PI * 2) * 58;
    stepTrailAt(cx, cy);
    await sleep(22);
    if (runId !== trailRunId) return;
  }
}
function runTrailNoLoop() {
  trailRunId++;
  clearTrail();
  trailCtx.fillStyle = '#ec4899';
  trailCtx.beginPath();
  trailCtx.arc(PEN_CANVAS_W / 2, PEN_CANVAS_H / 2, 6, 0, Math.PI * 2);
  trailCtx.fill();
  trailFeedback.innerHTML = '<span style="color:#dc2626;">🐞 Quên bọc trong <code>liên tục</code>: Scratch chỉ đi tới chuột đúng <b>1</b> lúc vừa bấm cờ xanh rồi dừng, nên chỉ có 1 chấm nhỏ!</span>';
}
trailBox.addEventListener('pointermove', e => {
  const rect = trailBox.getBoundingClientRect();
  const cx = (e.clientX - rect.left) / rect.width * PEN_CANVAS_W;
  const cy = (e.clientY - rect.top) / rect.height * PEN_CANVAS_H;
  stepTrailAt(cx, cy);
});
trailBox.addEventListener('pointerleave', () => { trailLastPt = null; });
document.querySelectorAll('#trailLab .pick').forEach(btn => {
  btn.addEventListener('click', e => { e.stopPropagation(); autoDrawTrail(btn.dataset.trail); });
});
document.getElementById('btnTrailAuto').addEventListener('click', e => { e.stopPropagation(); autoDrawTrail(trailMode); });
document.getElementById('btnTrailNoLoop').addEventListener('click', e => { e.stopPropagation(); runTrailNoLoop(); });
document.getElementById('btnTrailClear').addEventListener('click', e => {
  e.stopPropagation();
  trailRunId++;
  clearTrail();
  trailFeedback.textContent = '🧽 Đã chạy "xóa tất cả" (phím c). Rê chuột lên Sân khấu hoặc bấm "▶️ Tự vẽ thử"!';
});
autoDrawTrail('rainbow');
/* ===== LAB 4 (Slide 12): HOA XOAY TRIỂN LÃM ===== */
const flowerBox = document.getElementById('flowerBox');
const flowerFeedback = document.getElementById('flowerFeedback');
const flowerCanvas = document.createElement('canvas');
flowerCanvas.width = 240;
flowerCanvas.height = 180;
flowerBox.appendChild(flowerCanvas);
const flowerCtx = flowerCanvas.getContext('2d');
function drawFlower(stepDeg) {
  const deg = Number(stepDeg);
  const count = Math.round(360 / deg);
  document.querySelectorAll('#flowerLab .pick').forEach(b => b.classList.toggle('active', Number(b.dataset.flower) === deg));
  flowerCtx.clearRect(0, 0, 240, 180);
  const cx = 120, cy = 90, side = 46;
  flowerCtx.lineWidth = 1.8;
  for (let i = 0; i < count; i++) {
    let dir = i * deg;
    let x = cx, y = cy;
    const hue = Math.round((i / count) * 360);
    flowerCtx.strokeStyle = `hsl(${hue}, 90%, 48%)`;
    flowerCtx.beginPath();
    flowerCtx.moveTo(x, y);
    for (let k = 0; k < 4; k++) {
      const rad = dir * Math.PI / 180;
      x += side * Math.cos(rad);
      y += side * Math.sin(rad);
      flowerCtx.lineTo(x, y);
      dir += 90;
    }
    flowerCtx.stroke();
  }
  flowerFeedback.innerHTML = `<span style="color:#15803d;">🌸 <code>lặp lại ${count}</code> × <code>xoay ${deg}°</code> = 360° → bông hoa <b>${count} cánh vuông</b> cầu vồng!</span>`;
}
document.querySelectorAll('#flowerLab .pick').forEach(btn => {
  btn.addEventListener('click', e => { e.stopPropagation(); drawFlower(btn.dataset.flower); });
});
drawFlower(10);
