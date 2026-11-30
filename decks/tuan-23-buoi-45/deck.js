(() => {
  const q = id => document.getElementById(id);
  const ANIMAL_LEAVES = {
    bay: { yes: '🦜 Vẹt', no: '🦅 Đại bàng' },
    khongBay: { yes: '🐟 Cá', no: '🐱 Mèo' }
  };
  let animalStage = 0;
  let animalBranch = '';

  function animalAnswer(yes) {
    if (animalStage === 0) {
      animalBranch = yes ? 'bay' : 'khongBay';
      animalStage = 1;
      q('animalQuestion').textContent = yes ? 'Có biết nói không?' : 'Có sống dưới nước không?';
      q('animalResult').textContent = '🌿';
      q('animalFeedback').textContent = 'Câu hỏi thứ hai đổi theo câu trả lời đầu tiên.';
      return;
    }
    if (animalStage === 1) {
      animalStage = 2;
      q('animalResult').textContent = ANIMAL_LEAVES[animalBranch][yes ? 'yes' : 'no'];
      q('animalQuestion').textContent = 'Máy đã đến một chiếc lá của cây.';
      q('animalFeedback').textContent = 'Mỗi lần chạy chỉ đi một đường từ gốc đến lá.';
    }
  }

  q('animalYes').addEventListener('click', e => { e.stopPropagation(); animalAnswer(true); });
  q('animalNo').addEventListener('click', e => { e.stopPropagation(); animalAnswer(false); });
  q('animalReset').addEventListener('click', e => {
    e.stopPropagation();
    animalStage = 0;
    animalBranch = '';
    q('animalQuestion').textContent = 'Có biết bay không?';
    q('animalResult').textContent = '❓';
    q('animalFeedback').textContent = 'Câu thứ hai phụ thuộc câu trả lời thứ nhất.';
  });

  document.querySelectorAll('#scoreLab [data-score]').forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation();
    const s = Number(btn.dataset.score);
    const [text, face] = s > 8 ? ['Xuất sắc!', '🤩'] : s > 6 ? ['Giỏi!', '😄'] : s > 4 ? ['Khá!', '🙂'] : ['Cố lên nhé!', '💪'];
    q('scoreResult').textContent = `${s} điểm → ${text}`;
    q('scoreFace').textContent = face;
    q('scoreFeedback').textContent = 'Máy dừng ở nhánh đúng đầu tiên, nên chỉ nói một câu.';
  }));
  q('scoreReset').addEventListener('click', e => {
    e.stopPropagation();
    q('scoreResult').textContent = 'Chọn một mức điểm';
    q('scoreFace').textContent = '🙂';
    q('scoreFeedback').textContent = 'Đúng 1 câu được chọn mỗi lần chạy.';
  });

  document.querySelectorAll('#drinkLab [data-money]').forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation();
    const m = Number(btn.dataset.money);
    const out = m >= 20 ? 'Trà sữa 🧋' : m >= 15 ? 'Nước cam 🍊' : m >= 10 ? 'Nước suối 💧' : 'Chưa đủ tiền!';
    q('drinkResult').textContent = `${m} nghìn → ${out}`;
    q('drinkFeedback').textContent = m >= 20 ? 'Đã kiểm tra nhánh cao nhất trước.'
      : m >= 15 ? 'Không đủ 20, thử nhánh 15.'
      : m >= 10 ? 'Không đủ 15, thử nhánh 10.'
      : 'Rơi vào nhánh còn lại.';
  }));
})();
