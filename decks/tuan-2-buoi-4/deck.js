const COORD_TARGET_X = 150;
const COORD_TARGET_Y = 70;
const COORD_GLIDE_MS = 1000;
const COORD_SCALE_X = 0.5;
const COORD_SCALE_Y = -1 / 3;
const coordSprite = document.getElementById('coordSprite');
const coordTag = document.getElementById('coordTag');
const coordFeedback = document.getElementById('coordFeedback');
const coordGuard = createRunGuard();
function placeCoord(x, y) {
  coordSprite.style.transform = `translate(${x * COORD_SCALE_X}px, ${y * COORD_SCALE_Y}px)`;
  coordTag.textContent = `(${x}, ${y})`;
}
onClick('coordGo', () => {
  coordGuard.next();
  coordSprite.classList.remove('glide');
  placeCoord(COORD_TARGET_X, COORD_TARGET_Y);
  coordFeedback.textContent = 'đi tới điểm x: 150 y: 70 → nhân vật tới ngay, không thấy đường đi.';
});
onClick('coordGlide', async () => {
  const run = coordGuard.next();
  coordSprite.classList.remove('glide');
  placeCoord(0, 0);
  coordSprite.getBoundingClientRect();
  coordSprite.classList.add('glide');
  coordFeedback.textContent = 'lướt trong 1 giây tới điểm x: 150 y: 70… nhân vật đang đi dần.';
  placeCoord(COORD_TARGET_X, COORD_TARGET_Y);
  await sleep(COORD_GLIDE_MS);
  if (!coordGuard.alive(run)) return;
  coordFeedback.textContent = 'Đã tới đích: em nhìn thấy đường đi dần.';
});
onClick('coordReset', () => {
  coordGuard.next();
  coordSprite.classList.remove('glide');
  placeCoord(0, 0);
  coordFeedback.textContent = 'Đã làm lại: nhân vật ở (0, 0).';
});
const signSprite = document.getElementById('signSprite');
const signTag = document.getElementById('signTag');
const signFeedback = document.getElementById('signFeedback');
function setSign(x, y, message) {
  signSprite.style.transform = `translate(${x * COORD_SCALE_X}px, ${y * COORD_SCALE_Y}px)`;
  signTag.textContent = `đang ở (${x}, ${y})`;
  signFeedback.textContent = message;
}
onClick('signRight', () => setSign(120, 0, 'X dương: nhân vật đi sang phải.'));
onClick('signUp', () => setSign(0, 100, 'Y dương: nhân vật đi lên trên.'));
onClick('signDown', () => setSign(0, -100, 'Y âm: nhân vật đi xuống dưới.'));
onClick('signReset', () => setSign(0, 0, 'Đã làm lại: về gốc (0, 0).'));
