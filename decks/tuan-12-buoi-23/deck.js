onClick('btnWarmCall', () => { document.getElementById('warmFeedback').textContent = 'Đúng: khối mang tên riêng gọi phần định nghĩa.'; bumpEl(document.getElementById('warmFeedback'),'bounce'); });
onClick('btnWarmSkip', () => { document.getElementById('warmFeedback').textContent = 'Chưa đúng: định nghĩa không tự chạy nếu chưa được gọi.'; bumpEl(document.getElementById('warmFeedback'),'shake'); });
onClick('btnWarmReset', () => { document.getElementById('warmFeedback').textContent = 'Bấm để xem khối tự tạo có chạy không.'; });
let calls = 0; const callCount = document.getElementById('callCount');
function showCalls(n) { calls += n; callCount.textContent = `${calls} lần gọi`; document.getElementById('callFeedback').textContent = `Khối đã chạy ${calls} lần; một định nghĩa có thể tái sử dụng.`; }
onClick('btnCallOnce', () => showCalls(1)); onClick('btnCallMany', () => showCalls(3)); onClick('btnCallReset', () => { calls = 0; callCount.textContent = '0 lần gọi'; });
const debugStatus = document.getElementById('debugStatus'); const debugFeedback = document.getElementById('debugFeedback');
onClick('btnDebugWrong', () => { debugStatus.textContent = 'Điểm: 0'; debugFeedback.textContent = 'Đã tái hiện: khối gọi chưa đặt điểm.'; bumpEl(debugFeedback,'shake'); });
onClick('btnDebugFix', () => { debugStatus.textContent = 'Điểm: 0'; debugFeedback.textContent = 'Đã sửa: gọi đúng định nghĩa đặt lại điểm.'; bumpEl(debugFeedback,'bounce'); });
onClick('btnDebugReset', () => { debugStatus.textContent = 'Điểm: 0'; debugFeedback.textContent = 'Tái hiện → tìm nguyên nhân → sửa → thử lại.'; });