onClick('btnWarmCall', () => { document.getElementById('warmFeedback').textContent = 'Đúng: lời gọi khởi động phần định nghĩa.'; bumpEl(document.getElementById('warmFeedback'),'bounce'); });
onClick('btnWarmSkip', () => { document.getElementById('warmFeedback').textContent = 'Chưa đúng: thiếu lời gọi thì phần thân không chạy.'; bumpEl(document.getElementById('warmFeedback'),'shake'); });
onClick('btnWarmReset', () => { document.getElementById('warmFeedback').textContent = 'Chọn một cách khởi động.'; });
const scoreValue = document.getElementById('scoreValue'); const resetFeedback = document.getElementById('resetFeedback');
onClick('btnResetGood', () => { scoreValue.textContent = 'Điểm: 0'; resetFeedback.textContent = 'Đúng: gọi đặt lại điểm giúp ván mới công bằng.'; bumpEl(resetFeedback,'bounce'); });
onClick('btnResetBad', () => { scoreValue.textContent = 'Điểm: 7'; resetFeedback.textContent = 'Chưa đúng: quên reset nên điểm cũ bị giữ lại.'; bumpEl(resetFeedback,'shake'); });
onClick('btnResetAgain', () => { scoreValue.textContent = 'Điểm: 7'; resetFeedback.textContent = 'Ván mới nên bắt đầu từ 0.'; });
let rewards = 0; const rewardCount = document.getElementById('rewardCount');
function addRewards(n) { rewards += n; rewardCount.textContent = `${rewards} phần thưởng`; document.getElementById('rewardFeedback').textContent = `Khối nhận phần thưởng đã chạy ${rewards} lần.`; }
onClick('btnRewardOne', () => addRewards(1)); onClick('btnRewardMany', () => addRewards(3)); onClick('btnRewardReset', () => { rewards = 0; rewardCount.textContent = '0 phần thưởng'; });