const OPEN_SCORE = 2;
const CAVE_BONUS = 2;
const MOUNTAIN = 'Sườn núi';
const CAVE = 'Hang sao';
const SEND_CHANGE = 'Đổi màn';
const SEND_OTHER = 'Mở cổng';

function markBlocks(root, blocks) {
  root.querySelectorAll('[data-block]').forEach(block => {
    block.classList.toggle('executing', blocks.includes(block.dataset.block));
  });
}

function updateReadouts(root, values) {
  root.querySelectorAll('[data-readout]').forEach(el => {
    el.textContent = values[el.dataset.readout];
  });
}

function stageView(root, state) {
  const scene = root.querySelector('.lab-stage');
  scene.classList.toggle('good', state.result === 'good');
  scene.classList.toggle('bad', state.result === 'bad');
  scene.querySelector('[data-landscape]').textContent = state.cave ? '💎' : '⛰️';
  scene.querySelector('[data-scene-name]').textContent = state.cave ? CAVE : MOUNTAIN;
  scene.querySelector('[data-star]').hidden = !state.star;
  scene.querySelector('[data-gate]').hidden = !state.gate;
  scene.querySelector('[data-speech]').hidden = !state.speech;
  updateReadouts(root, state.readouts);
  markBlocks(root, state.blocks);
  const feedback = root.querySelector('.anim-feedback');
  feedback.textContent = state.feedback;
  feedback.dataset.result = state.result || '';
}

// Các bước chạy do học sinh bấm, để có thể dừng ở từng khối.
function attachSequence(root, initial, sequences) {
  const next = root.querySelector('[data-action="next"]');
  const count = root.querySelector('[data-count]');
  let steps = [];
  let index = -1;
  let view = initial;

  function render() {
    stageView(root, view);
    next.disabled = index + 1 >= steps.length;
    count.textContent = index < 0 ? 'Chưa chạy' : 'Bước ' + (index + 1) + ' / ' + steps.length;
  }

  function advance() {
    index++;
    view = { ...view, ...steps[index] };
    render();
  }

  onClick(next, advance);
  Object.entries(sequences).forEach(([name, sequence]) => {
    onClick(root.querySelector('[data-action="' + name + '"]'), () => {
      steps = sequence;
      index = -1;
      view = initial;
      advance();
    });
  });
  onClick(root.querySelector('[data-action="reset"]'), () => {
    steps = [];
    index = -1;
    view = initial;
    render();
  });
  render();
}

const warm = document.querySelector('[data-warm]');
const warmCollect = warm.querySelector('[data-action="star"]');
let warmScore = OPEN_SCORE - 1;
function renderWarm(gate = 'Chưa thử', text = 'Cổng kiểm tra điểm tại lúc em bấm.', result = '', blocks = []) {
  stageView(warm, {
    blocks: [], gate: true, star: warmScore < OPEN_SCORE, feedback: text, result,
    readouts: { score: warmScore, gate }
  });
  warmCollect.disabled = warmScore >= OPEN_SCORE;
  markBlocks(warm.closest('.cols'), blocks);
}
onClick(warmCollect, () => {
  warmScore++;
  renderWarm('Chưa thử', '1 + 1 = 2 điểm. Bấm Cổng để kiểm tra lại.', 'good', ['warm-add']);
});
renderWarm();
onClick(warm.querySelector('[data-action="gate"]'), () => {
  if (warmScore >= OPEN_SCORE) {
    renderWarm('Đủ điểm', '2 lớn hơn 1. Cổng cho qua khi em bấm.', 'good');
  } else {
    renderWarm('Chưa đủ điểm', '1 bằng 1. Nhặt thêm 1 sao rồi thử lại.', 'bad');
  }
});
onClick(warm.querySelector('[data-action="reset"]'), () => {
  warmScore = OPEN_SCORE - 1;
  renderWarm();
});

const messageRoot = document.querySelector('[data-lab="message"]');
const messageInitial = {
  cave: false, gate: true, star: false, blocks: [],
  readouts: { message: '—', stage: 'Đợi tin Đổi màn' },
  feedback: 'Chọn một tin rồi bấm Bước tiếp để xem đường đi của tin.'
};
const messageClick = {
  blocks: ['click'],
  feedback: 'Cú bấm kích hoạt kịch bản của Cổng.'
};
attachSequence(messageRoot, messageInitial, {
  match: [
    messageClick,
    { blocks: ['send'], readouts: { message: SEND_CHANGE, stage: 'Có tin phù hợp' },
      feedback: 'Cổng phát tin Đổi màn. Kịch bản có khối nhận cùng tin được kích hoạt.' },
    { blocks: ['receive'], readouts: { message: SEND_CHANGE, stage: 'Đã nhận tin' },
      feedback: 'Sân khấu nhận đúng tin Đổi màn, bắt đầu kịch bản của mình.' },
    { blocks: ['backdrop'], cave: true, readouts: { message: SEND_CHANGE, stage: CAVE },
      feedback: 'Sân khấu đã đổi sang Hang sao. Cổng vẫn hiện vì kịch bản này chỉ đổi phông nền.', result: 'good' }
  ],
  mismatch: [
    messageClick,
    { blocks: ['sendWrong'], readouts: { message: SEND_OTHER, stage: 'Đợi tin Đổi màn' },
      feedback: 'Sân khấu chỉ nhận Đổi màn. Tin Mở cổng đi qua mà kịch bản đổi cảnh không chạy.', result: 'bad' }
  ]
});

const waitRoot = document.querySelector('[data-lab="wait"]');
const waitInitial = {
  cave: false, star: false, gate: true, blocks: [],
  readouts: { sender: 'Chưa gửi', stage: 'Chưa đổi', star: 'Đang ẩn' },
  feedback: 'Trong ví dụ này, cả hai bên nhận đều có khối đợi.'
};
const receivers = ['stageRecv', 'stageDelay', 'starRecv', 'starDelay'];
attachSequence(waitRoot, waitInitial, {
  plain: [
    { blocks: ['send'], readouts: { sender: 'Đã gửi', stage: 'Sắp chạy', star: 'Sắp chạy' },
      feedback: 'Cổng phát tin. Cả Sân khấu và Sao hang đều có khối nhận Đổi màn.' },
    { blocks: [...receivers, 'say'], speech: true,
      readouts: { sender: 'Đã nói', stage: 'Đang đợi', star: 'Đang đợi' },
      feedback: 'Cổng đã nói “Sẵn sàng!” trong khi cả hai bên nhận vẫn đợi.', result: 'bad' },
    { blocks: ['backdrop', 'starDelay'], cave: true,
      readouts: { sender: 'Đã nói', stage: 'Đã đổi', star: 'Đang đợi' },
      feedback: 'Sân khấu đổi phông nền sau 0,5 giây. Sao hang vẫn đang đợi.' },
    { blocks: ['show'], star: true,
      readouts: { sender: 'Đã nói', stage: 'Đã đổi', star: 'Đã hiện' },
      feedback: 'Sao hang hiện sau 1 giây. Lời báo của Cổng đã xuất hiện từ trước đó.' }
  ],
  wait: [
    { blocks: ['sendWait'], readouts: { sender: 'Đang đợi', stage: 'Sắp chạy', star: 'Sắp chạy' },
      feedback: 'Cổng phát tin Đổi màn và tạm dừng ở khối này.' },
    { blocks: ['sendWait', ...receivers], readouts: { sender: 'Đang đợi', stage: 'Đang đợi', star: 'Đang đợi' },
      feedback: 'Hai bên nhận đều đã vào kịch bản. Mỗi bên có thời gian đợi riêng.' },
    { blocks: ['sendWait', 'backdrop', 'starDelay'], cave: true,
      readouts: { sender: 'Đang đợi', stage: 'Đã đổi', star: 'Đang đợi' },
      feedback: 'Sân khấu xong trước. Cổng vẫn đợi Sao hang chạy xong.' },
    { blocks: ['show'], star: true,
      readouts: { sender: 'Sắp chạy tiếp', stage: 'Đã đổi', star: 'Đã hiện' },
      feedback: 'Sao hang đã hiện. Cả hai kịch bản nhận tin đã hoàn thành.' },
    { blocks: ['say'], speech: true,
      readouts: { sender: 'Đã nói', stage: 'Đã đổi', star: 'Đã hiện' },
      feedback: 'Cổng nói “Sẵn sàng!” khi cảnh và Sao hang đều đã sẵn sàng.', result: 'good' }
  ]
});

const game = document.querySelector('[data-lab="game"]');
const gameNext = game.querySelector('[data-action="next"]');
const gameCollect = game.querySelector('[data-action="collect"]');
const gamePortal = game.querySelector('[data-action="portal"]');
const gameCount = game.querySelector('[data-count]');
const initialGame = {
  score: 0, level: 1, gateState: 'Chưa đủ điểm', star: true, gate: true,
  cave: false, blocks: [], result: '',
  feedback: 'Thử bấm Cổng khi chưa đủ 2 điểm, rồi nhặt sao để đi tiếp.'
};
const switchSteps = [
  { gateState: 'Đủ điểm', blocks: ['check'],
    feedback: 'Điểm > 1 và màn = 1 đều đúng. Cổng được phép gửi tin.' },
  { gateState: 'Đã gửi tin', blocks: ['send'],
    feedback: 'Cổng phát tin Đổi màn.' },
  { blocks: ['receive'], feedback: 'Sân khấu nhận tin và bắt đầu kịch bản đổi màn.' },
  { cave: true, blocks: ['backdrop'], feedback: 'Phông nền chuyển sang Hang sao. Việc hiện hoặc ẩn thuộc về nhân vật.' },
  { level: 2, blocks: ['level'], feedback: 'Sân khấu ghi màn = 2. Cảnh và biến màn đã khớp.' },
  { blocks: ['sceneEvent'], feedback: 'Sự kiện đổi phông nền kích hoạt phần lệnh của từng nhân vật.' },
  { star: true, gate: false, gateState: 'Đã ẩn', blocks: ['hide', 'show'], result: 'good',
    feedback: 'Cổng và Sao ngoài ẩn. Sao hang hiện và có thể được nhặt.' }
];
let gameView = { ...initialGame };
let switchIndex = -1;

function renderGame() {
  const switching = switchIndex >= 0 && switchIndex < switchSteps.length - 1;
  gameNext.disabled = !switching;
  gameCollect.disabled = switching || !gameView.star;
  gamePortal.disabled = switching || !gameView.gate;
  gameCollect.textContent = gameView.level === 1 ? 'Nhặt sao ngoài' : 'Nhặt sao hang';
  gameCount.textContent = switchIndex < 0 ? 'Chưa đổi màn' : 'Bước ' + (switchIndex + 1) + ' / ' + switchSteps.length;
  stageView(game, {
    ...gameView,
    readouts: { score: gameView.score, level: gameView.level, gate: gameView.gateState }
  });
}

onClick(gameCollect, () => {
  if (gameView.level === 1) {
    gameView.score++;
    gameView.star = gameView.score < OPEN_SCORE;
    gameView.gateState = gameView.star ? 'Chưa đủ điểm' : 'Đủ điểm';
    gameView.blocks = ['point'];
    gameView.feedback = gameView.star ? 'Sao ngoài cộng 1 điểm. Cổng cần 2 điểm.' : 'Đã có 2 điểm. Sao ngoài ẩn, em có thể bấm Cổng.';
  } else {
    gameView.score += CAVE_BONUS;
    gameView.star = false;
    gameView.blocks = ['bonus'];
    gameView.feedback = 'Sao hang cộng 2 điểm rồi ẩn. Em đã nhặt xong sao ở màn 2.';
  }
  gameView.result = 'good';
  renderGame();
});

function nextGameStep() {
  switchIndex++;
  gameView = { ...gameView, ...switchSteps[switchIndex] };
  renderGame();
}

onClick(gamePortal, () => {
  if (gameView.score >= OPEN_SCORE && gameView.level === 1) {
    gameView.result = '';
    nextGameStep();
  } else {
    gameView.blocks = ['check'];
    gameView.feedback = 'Điểm chưa lớn hơn 1. Cổng chưa phát tin, Sân khấu vẫn ở màn 1.';
    gameView.result = 'bad';
    renderGame();
  }
});
onClick(gameNext, nextGameStep);
onClick(game.querySelector('[data-action="reset"]'), () => {
  gameView = { ...initialGame };
  switchIndex = -1;
  renderGame();
});
renderGame();

// Giữ checklist của mẫu cũ và hỗ trợ tick bằng bàn phím.
document.querySelectorAll('#tests li').forEach(item => {
  item.tabIndex = 0;
  item.setAttribute('role', 'checkbox');
  item.setAttribute('aria-checked', 'false');
  onClick(item, () => item.setAttribute('aria-checked', String(item.classList.contains('checked'))));
  item.addEventListener('keydown', event => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      event.stopPropagation();
      item.click();
    }
  });
});
document.querySelectorAll('.award').forEach(button => {
  onClick(button, () => button.setAttribute('aria-pressed', String(button.classList.contains('lit'))));
});
document.querySelectorAll('.btn-reveal').forEach(button => {
  button.setAttribute('aria-expanded', 'false');
  onClick(button, () => button.setAttribute('aria-expanded', String(button.closest('.k-card').classList.contains('open'))));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.fullscreenElement) {
    document.getElementById('btnExitFs').click();
  }
});
