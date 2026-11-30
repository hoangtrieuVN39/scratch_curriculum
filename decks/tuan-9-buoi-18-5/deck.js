/* --- INTERACTIVE COMPONENT 1: Reflex Minigame --- */
const reflexQuestions = [
  {
    emoji: "🎲",
    q: "Khối [lấy ngẫu nhiên từ (1) đến (6)] có thể tạo ra những số nào?",
    opts: [
      { text: "Các số nguyên: 1, 2, 3, 4, 5, 6", correct: true },
      { text: "Chỉ có thể ra số 1 hoặc số 6", correct: false }
    ]
  },
  {
    emoji: "⏳",
    q: "Để đồng hồ đếm ngược từ 60 về 0, em dùng khối nào?",
    opts: [
      { text: "thay đổi [thời gian] một lượng (-1)", correct: true },
      { text: "đặt [thời gian] thành (-1)", correct: false }
    ]
  },
  {
    emoji: "⚖️",
    q: "Điều kiện để kiểm tra điểm lớn hơn 10 VÀ thời gian còn lớn hơn 0 là gì?",
    opts: [
      { text: "<(điểm > 10) và (thời gian > 0)>", correct: true },
      { text: "<(điểm > 10) hoặc (thời gian = 0)>", correct: false }
    ]
  },
  {
    emoji: "🔤",
    q: "Khối [kết hợp [Điểm số: ] (điểm)] dùng để làm gì?",
    opts: [
      { text: "Nối chữ và giá trị biến thành 1 câu nói", correct: true },
      { text: "Cộng 2 số lại với nhau", correct: false }
    ]
  }
];
let currentReflexIdx = 0;
let reflexStreakCount = 0;
const reflexCard = document.getElementById('reflexCard');
const reflexEmoji = document.getElementById('reflexEmoji');
const reflexQuestion = document.getElementById('reflexQuestion');
const reflexFeedback = document.getElementById('reflexFeedback');
const reflexStreak = document.getElementById('reflexStreak');
const reflexOptions = document.getElementById('reflexOptions');
function renderReflex() {
  const rq = reflexQuestions[currentReflexIdx];
  reflexEmoji.textContent = rq.emoji;
  reflexQuestion.textContent = rq.q;
  reflexFeedback.textContent = "Cả lớp cùng biểu quyết nhanh trước khi click!";
  reflexCard.className = "reflex-card";

  reflexOptions.innerHTML = rq.opts.map(opt => `
    <button class="btn-reflex" data-ans="${opt.correct}">${opt.text}</button>
  `).join('');

  reflexOptions.querySelectorAll('.btn-reflex').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const isCorrect = (btn.dataset.ans === 'true');
      if (isCorrect) {
        reflexStreakCount++;
        reflexCard.className = "reflex-card correct";
        reflexFeedback.innerHTML = `<span style="color:#16a34a; font-weight:800;">🎉 CHÍNH XÁC! Phản xạ xuất sắc!</span>`;
      } else {
        reflexStreakCount = 0;
        reflexCard.className = "reflex-card wrong";
        reflexFeedback.innerHTML = `<span style="color:#dc2626; font-weight:800;">💡 Chưa chuẩn rồi, đáp án đúng là phương án kia nhé!</span>`;
      }
      reflexStreak.textContent = `🔥 Chuỗi đúng: ${reflexStreakCount}`;

      setTimeout(() => {
        currentReflexIdx = (currentReflexIdx + 1) % reflexQuestions.length;
        renderReflex();
      }, 1300);
    });
  });
}
renderReflex();
/* --- INTERACTIVE COMPONENT 2: Arcade Game Picker Wheel --- */
const arcadeGames = [
  { title: "🎯 1. Đoán Số Thần Tài", sub: "Thể loại: Logic / Số học · Độ khó: ⭐ Dễ", level: "easy", slideGo: 4 },
  { title: "🍎💣 2. Hứng Táo & Tránh Bom", sub: "Thể loại: Thu thập / Phản xạ · Độ khó: ⭐ Dễ", level: "easy", slideGo: 5 },
  { title: "🚀☄️ 3. Né Thiên Thạch Vũ Trụ", sub: "Thể loại: Sinh tồn / Tăng tốc · Độ khó: ⭐⭐ Vừa", level: "med", slideGo: 6 },
  { title: "🧠⚡ 4. Thần Tính Siêu Tốc", sub: "Thể loại: Math Battle / Trí tuệ · Độ khó: ⭐⭐ Vừa", level: "med", slideGo: 7 },
  { title: "🏓🌈 5. Pong Tâng Bóng Cầu Vồng", sub: "Thể loại: Arcade cổ điển · Độ khó: ⭐⭐⭐ Thử thách", level: "hard", slideGo: 8 },
  { title: "🦖🌵 6. Khủng Long Vượt Sa Mạc", sub: "Thể loại: Runner vô tận · Độ khó: ⭐⭐⭐ Thử thách", level: "hard", slideGo: 9 }
];
let currentFilter = "all";
const wheelScreen = document.getElementById('wheelScreen');
const wheelTitle = document.getElementById('wheelTitle');
const wheelSub = document.getElementById('wheelSub');
const btnSpinWheel = document.getElementById('btnSpinWheel');
const filterButtons = document.querySelectorAll('.btn-filter');
let isWheelSpinning = false;
filterButtons.forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;

    const filtered = (currentFilter === "all")
      ? arcadeGames
      : arcadeGames.filter(g => g.level === currentFilter);

    const pick = filtered[0];
    wheelTitle.textContent = pick.title;
    wheelSub.textContent = pick.sub;
  });
});
btnSpinWheel.addEventListener('click', e => {
  e.stopPropagation();
  if (isWheelSpinning) return;
  isWheelSpinning = true;
  wheelScreen.classList.add('spinning');
  btnSpinWheel.disabled = true;

  const filtered = (currentFilter === "all")
    ? arcadeGames
    : arcadeGames.filter(g => g.level === currentFilter);

  let counter = 0;
  const interval = setInterval(() => {
    const tempPick = filtered[Math.floor(Math.random() * filtered.length)];
    wheelTitle.textContent = tempPick.title;
    wheelSub.textContent = tempPick.sub;
    counter++;
    if (counter > 14) {
      clearInterval(interval);
      wheelScreen.classList.remove('spinning');
      btnSpinWheel.disabled = false;
      isWheelSpinning = false;

      const finalPick = filtered[Math.floor(Math.random() * filtered.length)];
      wheelTitle.textContent = finalPick.title;
      wheelSub.innerHTML = `${finalPick.sub} &nbsp;|&nbsp; <strong style="color:#059669; cursor:pointer;" onclick="goTo(${finalPick.slideGo})">👉 Bấm để xem Slide hướng dẫn</strong>`;
    }
  }, 80);
});
/* Click game card on slide 4 to jump to detail slide */
document.querySelectorAll('.game-card').forEach((gc, idx) => {
  gc.addEventListener('click', e => {
    e.stopPropagation();
    goTo(idx + 4);
  });
});
