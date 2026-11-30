/* arena.js — Minigame Đúng / Sai. Markup: <div class="arena-wrap" data-arena="KEY"></div>
   Dữ liệu deck.json: "arenas": { "KEY": { "rule"?: "...", "items": [{ "emoji", "text", "sub", "answer": true|false, "explain" }] } }
   Không tự chuyển câu: giáo viên bấm "Câu tiếp theo ➡️". */
(() => {
  const DEFAULT_RULE = 'Đọc to tình huống → cả lớp đoán → bấm <strong>✅ ĐÚNG</strong> hoặc <strong>❌ SAI</strong>';
  const WAIT_TEXT = 'Cả lớp đoán trước, rồi thầy/cô bấm để kiểm tra nhé!';
  const POP_MS = 300;
  document.querySelectorAll('[data-arena]').forEach(root => {
    const cfg = Deck.data.arenas?.[root.dataset.arena];
    if (!cfg) throw new Error('arena: thiếu dữ liệu deck.json arenas.' + root.dataset.arena);
    const items = cfg.items;
    root.classList.add('arena-wrap');
    root.insertAdjacentHTML('afterbegin', `
      <div class="arena-rule-bar"><span>${cfg.rule || DEFAULT_RULE}</span><span class="arena-streak-badge">🔥 Chuỗi đúng: 0</span></div>
      <div class="arena-scenario">
        <div class="arena-scenario-emoji"></div>
        <div class="arena-scenario-text"></div>
        <div class="arena-scenario-sub"></div>
      </div>
      <div class="arena-btns">
        <button class="btn-arena win" data-choice="true">✅ ĐÚNG!</button>
        <button class="btn-arena lose" data-choice="false">❌ SAI!</button>
      </div>
      <div class="arena-feedback-msg"></div>
      <button class="btn-arena-next" style="display:none;">Câu tiếp theo ➡️</button>`);
    const $ = sel => root.querySelector(sel);
    const scenario = $('.arena-scenario'), streakEl = $('.arena-streak-badge'), feedback = $('.arena-feedback-msg');
    const btnTrue = $('[data-choice="true"]'), btnFalse = $('[data-choice="false"]'), btnNext = $('.btn-arena-next');
    let idx = 0, streak = 0, answered = false;
    function load() {
      answered = false;
      [btnTrue, btnFalse].forEach(b => { b.disabled = false; b.classList.remove('correct-glow', 'wrong-glow'); });
      scenario.classList.remove('right', 'wrongc');
      const s = items[idx];
      $('.arena-scenario-emoji').textContent = s.emoji || '🎮';
      $('.arena-scenario-text').innerHTML = `Câu ${idx + 1}/${items.length}: ${s.text}`;
      $('.arena-scenario-sub').innerHTML = s.sub || '';
      feedback.textContent = WAIT_TEXT;
      btnNext.style.display = 'none';
      bumpEl(scenario, 'pop');
      setTimeout(() => scenario.classList.remove('pop'), POP_MS);
    }
    function answer(chosen) {
      if (answered) return;
      answered = true;
      const s = items[idx];
      const correct = chosen === s.answer;
      btnTrue.disabled = btnFalse.disabled = true;
      (chosen ? btnTrue : btnFalse).classList.add(correct ? 'correct-glow' : 'wrong-glow');
      scenario.classList.add(correct ? 'right' : 'wrongc');
      streak = correct ? streak + 1 : 0;
      feedback.innerHTML = correct
        ? `<span style="color:#15803d;">🎉 CHÍNH XÁC! ${s.explain}</span>`
        : `<span style="color:#dc2626;">💡 Chưa đúng — đáp án là ${s.answer ? 'ĐÚNG' : 'SAI'}. ${s.explain}</span>`;
      streakEl.textContent = `🔥 Chuỗi đúng: ${streak}`;
      bumpEl(streakEl);
      btnNext.textContent = idx < items.length - 1 ? 'Câu tiếp theo ➡️' : 'Chơi lại từ đầu 🔄';
      btnNext.style.display = 'block';
    }
    onClick(btnTrue, () => answer(true));
    onClick(btnFalse, () => answer(false));
    onClick(btnNext, () => {
      idx = (idx + 1) % items.length;
      if (idx === 0) { streak = 0; streakEl.textContent = '🔥 Chuỗi đúng: 0'; }
      load();
    });
    load();
  });
})();
