/* quiz.js — Đấu trường Quiz A/B/C/D, 20 điểm/câu. Markup: <div class="quiz-arena" data-quiz="KEY"></div>
   Dữ liệu deck.json: "quizzes": { "KEY": {
     "name": "Buổi 31", "questions": [{ "q", "opts": [4 đáp án], "ans": 0..3, "explain" }],
     "titles": { "high": "≥ 80 điểm", "mid": "≥ 40 điểm", "low": "còn lại" }, "trophy"?: "🏆", "finale"?: "html" } } */
(() => {
  const POINTS = 20, HIGH = 80, MID = 40;
  const LETTERS = ['A', 'B', 'C', 'D'];
  document.querySelectorAll('[data-quiz]').forEach(root => {
    const cfg = Deck.data.quizzes?.[root.dataset.quiz];
    if (!cfg) throw new Error('quiz: thiếu dữ liệu deck.json quizzes.' + root.dataset.quiz);
    const qs = cfg.questions;
    root.classList.add('quiz-arena');
    root.insertAdjacentHTML('afterbegin', `
      <div class="quiz-header"><span class="quiz-progress"></span><span class="quiz-score" style="color:var(--scratch-orange); font-weight:900;">⭐ Điểm: 0</span></div>
      <div class="quiz-question-box"></div>
      <div class="quiz-options"></div>
      <div class="quiz-explain"></div>
      <div class="quiz-nav-row"><button class="btn-quiz-next">Câu tiếp theo ➡️</button></div>`);
    const $ = sel => root.querySelector(sel);
    const progress = $('.quiz-progress'), scoreEl = $('.quiz-score'), question = $('.quiz-question-box');
    const options = $('.quiz-options'), explain = $('.quiz-explain'), btnNext = $('.btn-quiz-next');
    let idx = 0, score = 0, answered = false;
    function titleFor(points) {
      if (points >= HIGH) return cfg.titles.high;
      if (points >= MID) return cfg.titles.mid;
      return cfg.titles.low;
    }
    function render() {
      answered = false;
      const q = qs[idx];
      progress.textContent = `Câu hỏi ${idx + 1} / ${qs.length}`;
      question.innerHTML = `${idx + 1}. ${q.q}`;
      explain.className = 'quiz-explain'; explain.textContent = '';
      btnNext.className = 'btn-quiz-next';
      options.innerHTML = q.opts.map((opt, i) =>
        `<button class="quiz-opt-btn" data-opt="${i}"><span class="quiz-opt-badge">${LETTERS[i]}</span><span>${opt}</span></button>`).join('');
      options.querySelectorAll('.quiz-opt-btn').forEach(btn => onClick(btn, () => select(Number(btn.dataset.opt))));
    }
    function select(chosen) {
      if (answered) return;
      answered = true;
      const q = qs[idx];
      options.querySelectorAll('.quiz-opt-btn').forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.ans) btn.classList.add('correct');
        else if (i === chosen) btn.classList.add('wrong');
      });
      if (chosen === q.ans) {
        score += POINTS;
        scoreEl.textContent = `⭐ Điểm: ${score}`;
        explain.innerHTML = `🎉 <strong>Chính xác!</strong> ${q.explain}`;
      } else {
        explain.innerHTML = `💡 <strong>Chưa đúng!</strong> Đáp án đúng là <strong>${LETTERS[q.ans]}</strong>. ${q.explain}`;
      }
      explain.classList.add('show');
      btnNext.textContent = idx < qs.length - 1 ? 'Câu tiếp theo ➡️' : 'Xem kết quả chung cuộc 🏆';
      btnNext.classList.add('show');
    }
    function finish() {
      progress.textContent = 'Hoàn thành!';
      question.innerHTML = `🎉 Hoàn thành Đấu trường Quiz ${cfg.name || ''}! Điểm của em: <strong>${score} / ${qs.length * POINTS}</strong>`;
      options.innerHTML = `<div class="quiz-finale"><div class="trophy">${cfg.trophy || '🏆'}</div>
        <h3>DANH HIỆU: ${titleFor(score)}</h3>${cfg.finale ? `<p>${cfg.finale}</p>` : ''}
        <button class="btn-quiz-next show quiz-restart">Chơi lại 🔄</button></div>`;
      onClick(options.querySelector('.quiz-restart'), () => { idx = 0; score = 0; scoreEl.textContent = '⭐ Điểm: 0'; render(); });
      explain.className = 'quiz-explain'; btnNext.className = 'btn-quiz-next';
    }
    onClick(btnNext, () => { if (idx < qs.length - 1) { idx++; render(); } else finish(); });
    render();
  });
})();
