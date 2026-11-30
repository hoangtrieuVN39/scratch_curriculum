/* PHÒNG THÍ NGHIỆM EVENTS */
const LAB_CAT_COSTUMES = ['🐱', '😺'];
const LAB_BUBBLE_MS = 2000;
const labCat = document.getElementById('labCat');
const labBubble = document.getElementById('labBubble');
const labTag = document.getElementById('labTag');
const labFeedback = document.getElementById('labFeedback');
let labCostume = 0, labSpaceCount = 0, labBubbleTimer = null;
function renderLab() {
  labCat.textContent = LAB_CAT_COSTUMES[labCostume];
  labTag.textContent = `trang phục ${labCostume + 1} · đã nhấn Space ${labSpaceCount} lần`;
}
function shakeLabCat() { labCat.classList.remove('shake'); void labCat.offsetWidth; labCat.classList.add('shake'); }
document.getElementById('btnLabSpace').addEventListener('click', e => {
  e.stopPropagation();
  labCostume = (labCostume + 1) % LAB_CAT_COSTUMES.length;
  labSpaceCount++;
  renderLab();
  labFeedback.innerHTML = '<span style="color:#15803d;">✅ <code>khi bấm phím [phím trắng]</code> chạy → <code>trang phục kế tiếp</code>: mèo đổi dáng!</span>';
});
document.getElementById('btnLabClick').addEventListener('click', e => {
  e.stopPropagation();
  labBubble.classList.add('show');
  clearTimeout(labBubbleTimer);
  labBubbleTimer = setTimeout(() => labBubble.classList.remove('show'), LAB_BUBBLE_MS);
  labFeedback.innerHTML = '<span style="color:#15803d;">✅ <code>Khi bấm vào nhân vật này</code> → <code>nói [Chào bạn!] trong (2) giây</code>. Bấm lại thì chào lại từ đầu!</span>';
});
document.getElementById('btnLabUp').addEventListener('click', e => {
  e.stopPropagation();
  shakeLabCat();
  labFeedback.innerHTML = '<span style="color:#b45309;">⚠️ Chưa có khối <code>khi bấm phím [mũi tên lên]</code> nên mèo đứng yên. Không có khối Events = không có phản ứng!</span>';
});
renderLab();
