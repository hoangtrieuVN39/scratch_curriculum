// Kiểm tra decks/<tên>/ theo AGENTS.md: chữ khối lệnh chính thức, block-head, thành phần bắt buộc, quy tắc tương tác.
// Dùng: node tools/lint.mjs [tên-deck ...]   (mặc định: mọi deck). Thoát mã 1 nếu có LỖI.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, DECKS_DIR, loadDeck } from './lib/deck.mjs';
import { parseHTML, walk, classesOf, hasClass, textContent } from './lib/html.mjs';
import { normalizeBlock, blockHeadText, blockMidHeads, blockArgs, isBlock } from './lib/blocks.mjs';

const DICT = JSON.parse(readFileSync(join(ROOT, 'framework/scratch-blocks-vi.json'), 'utf8'));
// Khối tên tự đặt (Khối của tôi) và khối chú thích (.note) không so với từ điển, chỉ cấm tiếng Anh.
const FREE_NAME = ['myblock', 'myblocks', 'custom', 'note'];
const ENGLISH = /\b(when|flag|clicked|forever|repeat|until|move|steps|turn|go to|glide|change|set|say|think|show|hide|costume|backdrop|broadcast|wait|stop|clone|delete|touching|ask|answer|pen|stamp|sprite|script)\b/i;

// Chữ sai thường gặp → chữ chính thức. Áp cho khối lệnh, <code> và chuỗi trích dẫn trong dữ liệu / JS.
const WRONG_TEXT = [
  [/tập lệnh này/i, 'kịch bản này'],
  [/các tập lệnh khác/i, 'các đoạn lệnh khác của nhân vật'],
  [/phát âm thanh[^"\n<]{0,30}cho đến hết/i, 'phát âm thanh … đến hết'],
  [/bấm vào sprite này|nhấp vào nhân vật này|click vào nhân vật này/i, 'Khi bấm vào nhân vật này'],
  [/khi nhấn phím/i, 'khi bấm phím'],
  [/phím \[?(cách|space|dấu cách|khoảng trắng)\]?/i, 'phím [phím trắng]'],
  [/dừng tất cả âm thanh|dừng mọi âm thanh/i, 'ngừng mọi âm thanh'],
  [/đi tới x:/i, 'đi tới điểm x:'],
  [/đặt ([xy]) thành/i, 'đặt x/y bằng'],
  [/(?<!thay )đổi ([xy]) (?:một lượng|thêm)|thay đổi ([xy]) thêm/i, 'thay đổi x/y một lượng'],
  [/xóa mọi hiệu ứng|xoá mọi hiệu ứng|xóa hiệu ứng đồ họa/i, 'bỏ các hiệu ứng đồ họa'],
  [/đổi trang phục thành/i, 'chuyển sang trang phục'],
  [/chuyển sang phông nền/i, 'đổi phông nền thành'],
  [/đặt hiệu ứng (\[[^\]]*\]|\S+) thành/i, 'đặt hiệu ứng … bằng'],
  [/chọn ngẫu nhiên từ/i, 'lấy ngẫu nhiên từ'],
  [/tạo bản sao của \[?(tôi|chính tôi|chính mình)\]?(?![\p{L}])/iu, 'tạo bản sao của [bản thân tôi]'],
  [/đặt bút xuống/i, 'đặt bút'],
  [/nhấc bút lên/i, 'nhấc bút'],
  [/đóng dấu/i, 'in hình'],
  [/đặt màu bút thành/i, 'chọn bút màu'],
  [/đặt kích thước bút thành/i, 'đặt kích thước bút vẽ bằng'],
  [/lặp lại \S+ lần/i, 'lặp lại 10 (khối "lặp lại" không có chữ "lần")'],
  [/lặp mãi mãi|lặp mãi/i, 'liên tục'],
  [/chờ \S+ giây/i, 'đợi … giây'],
];
const SOUND_TAG = /<audio\b|new Audio\(|AudioContext|\.play\(\)/;
const REMOTE = /\b(?:src|href)="https?:\/\/(?!fonts\.(?:googleapis|gstatic)\.com)|url\(\s*['"]?https?:/;
const AUTO_ADVANCE = /setTimeout\([^;]{0,200}?\b(load\w*|render\w*Question|next\w*Question|nextScenario|goTo|Deck\.next)\s*\(/;
const PHYSICAL = /đứng lên|ngồi xuống|giơ tay|vận động/i;
const COMPONENT_CLASSES = ['anim-lab', 'game-lab', 'quiz-arena', 'arena-wrap', 'story-gen', 'clinic-card', 'k-card', 'award-grid'];

function lintDeck(name) {
  const errors = [], warnings = [];
  const deck = loadDeck(name);
  const err = (line, msg) => errors.push(`slides.html:${line}: ${msg}`);
  const tree = parseHTML(deck.slides);
  const nodes = [...walk(tree)];
  const slides = nodes.filter(n => n.tag === 'section' && hasClass(n, 'slide'));
  const d = deck.data;

  // --- deck.json
  for (const k of ['file', 'title', 'week', 'session', 'type']) if (d[k] === undefined) errors.push(`deck.json: thiếu "${k}"`);
  if (!['hoc', 'bai-tap', 'dac-biet'].includes(d.type)) errors.push(`deck.json: type phải là hoc | bai-tap | dac-biet`);
  if (d.file !== `${name}.html`) errors.push(`deck.json: file phải là ${name}.html`);

  // --- khối lệnh
  for (const n of nodes) {
    if (!isBlock(n)) continue;
    const cls = classesOf(n);
    let head = blockHeadText(n).replace(/\s+/g, ' ').trim();
    // Khối chỉ chứa một biểu thức .bool (vd phép so sánh đứng riêng): xét chữ của chính biểu thức đó.
    const soleBool = n.children.filter(ch => ch.tag && hasClass(ch, 'bool'));
    if (head === '%' && soleBool.length === 1) head = blockHeadText(soleBool[0]).replace(/\s+/g, ' ').trim();
    const norm = normalizeBlock(head);
    if (cls.includes('c-block')) {
      const loose = n.children.filter(ch => (ch.text !== undefined && ch.text.trim()) || (ch.tag && hasClass(ch, 'block-arg')));
      if (loose.length && n.children.some(ch => ch.tag && hasClass(ch, 'c-body'))) err(n.line, `c-block "${head}": bọc chữ + block-arg trong một <span class="block-head">`);
    }
    if (FREE_NAME.some(c => cls.includes(c))) {
      if (cls.includes('note') && !/^[(…]/.test(head)) err(n.line, `khối .note chỉ dành cho chú thích dạng "(…)", không dùng để né lint khối thật: "${head}"`);
      if (ENGLISH.test(head)) err(n.line, `khối của tôi "${head}" có chữ tiếng Anh`);
      continue;
    }
    if (cls.includes('define')) {
      if (!/^định nghĩa\s+\S/i.test(head)) err(n.line, `khối định nghĩa phải bắt đầu bằng "định nghĩa": "${head}"`);
      continue;
    }
    if (/\s\/\s/.test(head)) { err(n.line, `khối song ngữ "${head}"`); continue; }
    // Khối điều kiện đứng riêng "<(a) > (b)>": thử bỏ cặp <…> ngoài cùng. "+" không có trong vi.json (giống tiếng Anh).
    const tpl = DICT.templates[norm]
      ?? (/^<.*>$/s.test(head) ? DICT.templates[normalizeBlock(head.slice(1, -1))] : undefined)
      ?? (norm === '% + %' ? { id: 'OPERATOR_ADD' } : undefined);
    if (!tpl) {
      const hint = WRONG_TEXT.find(([re]) => re.test(head));
      err(n.line, `khối không đúng chữ Scratch chính thức: "${head}"${hint ? ` → dùng "${hint[1]}"` : ''}`);
      continue;
    }
    for (const mid of blockMidHeads(n)) {
      const m = mid.replace(/\s+/g, ' ').trim();
      if (m && !DICT.templates[normalizeBlock(m)]) err(n.line, `nhánh giữa của khối "${head}" không đúng chữ Scratch: "${m}" (vd "nếu không thì")`);
    }
    const args = blockArgs(n);
    if (tpl.id === 'CONTROL_STOP' && args[0] && !DICT.menus.stop.includes(args[0].toLowerCase()))
      err(n.line, `dừng lại [${args[0]}] — menu chính thức: ${DICT.menus.stop.join(' / ')}`);
  }

  // --- chữ sai trong khối, <code>, chuỗi trích dẫn
  const snippets = [];
  for (const n of nodes) if (n.tag === 'code') snippets.push([n.line, textContent(n)]);
  const quoted = s => [...s.matchAll(/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([^`]{2,400})`|<code>([\s\S]*?)<\/code>|class="block[^"]*">([\s\S]*?)<\/div>/g)].map(m => m.slice(1).find(Boolean));
  for (const s of quoted(JSON.stringify(d))) snippets.push(['deck.json', s]);
  for (const s of quoted(deck.js)) snippets.push(['deck.js', s]);
  const seen = new Set();
  for (const [where, text] of snippets) {
    for (const [re, fix] of WRONG_TEXT) {
      const m = text.match(re);
      if (!m) continue;
      const key = `${where}|${m[0]}`;
      if (seen.has(key)) continue;
      seen.add(key);
      errors.push(`${typeof where === 'number' ? 'slides.html:' + where : where}: "${m[0]}" → dùng "${fix}"`);
    }
  }

  // --- tài nguyên ngoài, âm thanh, tự chuyển câu
  const all = deck.slides + deck.css + deck.js;
  if (REMOTE.test(all)) errors.push('tài nguyên từ internet (chỉ cho phép font Google) — deck phải chạy offline');
  if (SOUND_TAG.test(all)) errors.push('deck phát âm thanh — lab chỉ mô phỏng bằng hình');
  if (AUTO_ADVANCE.test(deck.js)) errors.push('deck.js: setTimeout tự chuyển câu — phải chờ giáo viên bấm "Câu tiếp theo ➡️"');
  if (/\.(?:addEventListener\(\s*['"]click['"]|onclick\s*=)/.test(deck.js)) {
    for (const m of deck.js.matchAll(/addEventListener\(\s*['"]click['"]\s*,\s*(?:async\s*)?\(?(\w*)\)?\s*=>\s*\{?([\s\S]{0,120})/g))
      if (!/stopPropagation/.test(m[2]) && !/onClick\(/.test(m[2])) warnings.push(`deck.js: handler click thiếu e.stopPropagation() — dùng onClick(el, fn): ${m[0].slice(0, 70)}`);
  }
  for (const s of slides) {
    const heading = nodes.filter(n => ['h1', 'h2', 'h3'].includes(n.tag) || hasClass(n, 'slide-tag')).filter(n => s === n || [...walk(s)].includes(n));
    for (const h of heading) if (PHYSICAL.test(textContent(h))) err(h.line, `hoạt động vận động thể chất: "${textContent(h).trim()}" — đổi sang bấm nút`);
  }

  // --- thành phần bắt buộc
  const count = c => nodes.filter(n => hasClass(n, c)).length;
  const arenaKeys = nodes.filter(n => n.attrs?.['data-arena']).map(n => n.attrs['data-arena']);
  const quizKeys = nodes.filter(n => n.attrs?.['data-quiz']).map(n => n.attrs['data-quiz']);
  for (const n of nodes.filter(n => n.attrs?.['data-arena'] || n.attrs?.['data-quiz'])) {
    if (n.children.some(ch => ch.tag || (ch.text !== undefined && ch.text.trim()))) errors.push(`slides.html:${n.line}: container data-arena/data-quiz phải rỗng (framework tự dựng nội dung; markup tĩnh cũ gây lặp/tràn)`);
  }
  for (const k of arenaKeys) {
    const items = d.arenas?.[k]?.items;
    if (!items) { errors.push(`deck.json: thiếu arenas.${k}`); continue; }
    if (items.length < 6 || items.length > 7) errors.push(`arenas.${k}: cần 6–7 tình huống (đang có ${items.length})`);
    if (items.some(it => typeof it.answer !== 'boolean' || !it.text || !it.explain)) errors.push(`arenas.${k}: mỗi tình huống cần text, answer (true/false), explain`);
    if (items.every(it => it.answer === items[0].answer)) errors.push(`arenas.${k}: đáp án phải xen kẽ ĐÚNG/SAI`);
  }
  for (const k of quizKeys) {
    const q = d.quizzes?.[k];
    if (!q) { errors.push(`deck.json: thiếu quizzes.${k}`); continue; }
    if (q.questions.length !== 5) errors.push(`quizzes.${k}: cần đúng 5 câu (đang có ${q.questions.length})`);
    if (q.questions.some(x => x.opts?.length !== 4 || !(x.ans >= 0 && x.ans < 4) || !x.explain)) errors.push(`quizzes.${k}: mỗi câu cần 4 đáp án, ans 0–3, explain`);
    if (new Set(q.questions.map(x => x.ans)).size < 3) errors.push(`quizzes.${k}: đáp án đúng phải rải ít nhất 3 vị trí A/B/C/D`);
    if (!q.titles?.high || !q.titles?.mid || !q.titles?.low) errors.push(`quizzes.${k}: cần titles.high / mid / low (danh hiệu theo điểm)`);
  }
  if (d.type !== 'dac-biet') {
    const labs = count('anim-lab');
    const needLabs = d.type === 'hoc' ? 2 : 1;
    if (labs < needLabs) errors.push(`cần ≥ ${needLabs} phòng thí nghiệm .anim-lab (đang có ${labs})`);
    if (!nodes.some(n => hasClass(n, 'clinic-card') && [...walk(n)].some(c => hasClass(c, 'btn-cure')))) errors.push('thiếu Bác sĩ Scratch (.clinic-card có nút .btn-cure "💊 Xem phương thuốc")');
    if (!arenaKeys.length) errors.push('thiếu Minigame Đúng/Sai (<div data-arena="...">)');
    if (!quizKeys.length) errors.push('thiếu Đấu trường Quiz (<div data-quiz="...">)');
    const notes = slides.some(s => /giáo viên/i.test(s.attrs['aria-label'] || '') || /giáo viên/i.test(textContent(s).slice(0, 300)));
    if (!notes) errors.push('thiếu slide Ghi chú cho giáo viên');
    const warm = slides.slice(1, 4).some(s => [...walk(s)].some(n => n.attrs?.['data-arena'] || n.attrs?.['data-quiz'] || n.attrs?.['data-interactive'] !== undefined || COMPONENT_CLASSES.some(c => hasClass(n, c))));
    if (!warm) errors.push('slide 2–4 cần có Khởi động tương tác (lab, Đúng/Sai hoặc quiz bấm được)');
    if (d.type === 'bai-tap' && !['Mức A', 'Mức B', 'Mức C'].every(m => deck.slides.includes(m))) errors.push('buổi Bài tập cần thử thách Mức A / Mức B / Mức C');
  }
  return { errors, warnings };
}

const names = process.argv.slice(2).map(a => a.replace(/\.html$/, '').replace(/^decks[\\/]/, ''));
const all = names.length ? names : readdirSync(DECKS_DIR).filter(n => existsSync(join(DECKS_DIR, n, 'deck.json')));
let bad = 0;
for (const name of all) {
  const { errors, warnings } = lintDeck(name);
  if (errors.length) bad++;
  console.log(`${errors.length ? 'LỖI' : 'OK '}  ${name}${errors.length ? `  (${errors.length} lỗi)` : ''}${warnings.length ? `  ${warnings.length} cảnh báo` : ''}`);
  for (const e of errors) console.log('   ✗ ' + e);
  for (const w of warnings) console.log('   ! ' + w);
}
process.exit(bad ? 1 : 0);
