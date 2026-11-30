// Chuyển một deck HTML cũ (tự chứa) thành decks/<tên>/ theo framework. Chỉ dùng khi migrate.
// Dùng: node tools/extract.mjs tuan-16-buoi-31.html [--type hoc|bai-tap|dac-biet] [--force]
// Kết quả là bản nháp: deck.js còn code arena/quiz riêng của deck → chuyển tay sang component (data-arena / data-quiz).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { ROOT, DECKS_DIR } from './lib/deck.mjs';

const ENGINE_IDS = ['slides', 'total', 'current', 'progressBar', 'counter', 'btnPrev', 'btnNext', 'brandSub', 'dotsEl', 'dots',
  'hasNavigated', 'touchStartX', 'touchEndX', 'touchStartY', 'btnFullscreen', 'btnExitFs', 'hint', 'deck', 'isAnimating'];
const ENGINE_FNS = ['goTo', 'next', 'prev', 'nextSlide', 'prevSlide', 'updateUI', 'render', 'buildDots', 'updateDots', 'toggleFullscreen',
  'enterFullscreen', 'exitFullscreen', 'isFullscreen', 'onFsChange', 'onFullscreenChange', 'syncFullscreenClass', 'updateFsClass', 'sleep', 'pickRandom', 'shuffle', 'bumpEl'];
// Đoạn code của component dùng chung (framework đã có) — bỏ để không gắn handler hai lần.
const SHARED_COMPONENT = /['"`]\.(btn-reveal|btn-cure|award)\b|\.k-card \.btn-reveal/;

function splitCss(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const out = [];
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    let depth = 1, k = open + 1;
    while (depth && k < css.length) { if (css[k] === '{') depth++; else if (css[k] === '}') depth--; k++; }
    out.push({ sel: css.slice(i, open).trim().replace(/\s+/g, ' '), body: css.slice(open + 1, k - 1), raw: css.slice(i, k).trim() });
    i = k;
  }
  return out;
}

/** Tách script thành các câu lệnh cấp cao nhất (đủ tốt cho code viết tay trong deck). */
function splitStatements(src) {
  const out = [];
  let depth = 0, start = 0, i = 0, quote = null;
  const tplDepth = [];
  while (i < src.length) {
    const c = src[i], n = src[i + 1];
    if (quote) {
      if (c === '\\') { i += 2; continue; }
      if (quote === '`' && c === '$' && n === '{') { tplDepth.push(depth); depth++; quote = null; i += 2; continue; }
      if (c === quote) quote = null;
      i++; continue;
    }
    if (c === '/' && n === '/') { i = src.indexOf('\n', i); if (i < 0) i = src.length; continue; }
    if (c === '/' && n === '*') { i = src.indexOf('*/', i) + 2; continue; }
    if (c === '"' || c === "'" || c === '`') { quote = c; i++; continue; }
    if ('({['.includes(c)) depth++;
    else if (')}]'.includes(c)) {
      depth--;
      if (tplDepth.length && tplDepth[tplDepth.length - 1] === depth) { tplDepth.pop(); quote = '`'; }
    } else if (c === '\n' && depth === 0) {
      const stmt = src.slice(start, i).trim();
      const code = stmt.replace(/\/\/.*$/gm, '').trim();
      if (!code || /[;}]$/.test(code)) {
        if (stmt) out.push(src.slice(start, i).replace(/^\n+/, ''));
        start = i + 1;
      }
    }
    i++;
  }
  if (src.slice(start).trim()) out.push(src.slice(start));
  return out;
}

function isEngineStatement(stmt) {
  const code = stmt.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
  if (!code) return false;
  const decl = code.match(/^(?:const|let|var)\s+([\s\S]*?)=/);
  if (decl) {
    const names = decl[1].split(',').map(s => s.trim());
    if (names.every(nm => ENGINE_IDS.includes(nm))) return true;
    // const a = ..., b = ...; trên một dòng
    const all = [...code.matchAll(/(?:^|,)\s*(?:const|let|var)?\s*([A-Za-z_$][\w$]*)\s*=/g)].map(m => m[1]);
    if (all.length && all.every(nm => ENGINE_IDS.includes(nm))) return true;
  }
  if (/^(?:const|let|var)\s+[\w$, ]+;$/.test(code) && code.match(/[\w$]+/g).slice(1).every(nm => ENGINE_IDS.includes(nm))) return true;
  const fn = code.match(/^(?:async\s+)?function\s+([\w$]+)/) || code.match(/^(?:const|let)\s+([\w$]+)\s*=\s*(?:async\s*)?(?:\([^)]*\)|[\w$]+)\s*=>/);
  if (fn && ENGINE_FNS.includes(fn[1])) return true;
  if (/^document\.addEventListener\(\s*['"](keydown|click|touchstart|touchend|fullscreenchange|webkitfullscreenchange)['"]/.test(code)) return true;
  if (/^(btnPrev|btnNext|dotsEl|progressBar)\b/.test(code)) return true;
  if (/^document\.getElementById\(['"](btnFullscreen|btnExitFs|btnPrev|btnNext)['"]\)/.test(code)) return true;
  if (/^(slides|document\.querySelectorAll\(['"]\.slide['"]\))\.forEach/.test(code)) return true;
  if (/^(buildDots|updateUI|render|updateDots)\(\);?$/.test(code) || /^goTo\(0\);?$/.test(code)) return true;
  if (SHARED_COMPONENT.test(code) && /^document\.querySelectorAll/.test(code)) return true;
  return false;
}

const args = process.argv.slice(2);
const file = args.find(a => a.endsWith('.html'));
if (!file) { console.error('Dùng: node tools/extract.mjs tuan-X-buoi-Y.html [--type hoc|bai-tap|dac-biet] [--force]'); process.exit(2); }
const name = basename(file, '.html');
const outDir = join(DECKS_DIR, name);
if (existsSync(join(outDir, 'deck.json')) && !args.includes('--force')) { console.error(`${outDir} đã có, thêm --force để ghi đè`); process.exit(1); }

const html = readFileSync(join(ROOT, basename(file)), 'utf8').replace(/\r\n/g, '\n');
const [, week, session] = name.match(/tuan-(\d+)-buoi-([\d.]+)/) || [];
const typeArg = args[args.indexOf('--type') + 1];
const sessionNum = Number(session);
const type = args.includes('--type') ? typeArg : sessionNum % 1 ? 'dac-biet' : sessionNum % 2 ? 'hoc' : 'bai-tap';
const title = html.match(/<title>([\s\S]*?)<\/title>/)[1].trim();

// --- slides.html: nội dung giữa <div class="deck" id="deck"> và <nav ...>
const deckOpen = html.match(/<div class="deck"[^>]*>/);
const deckStart = deckOpen.index + deckOpen[0].length;
const navAt = html.indexOf('<nav', deckStart);
let slides = html.slice(deckStart, navAt).trimEnd().replace(/<\/div>\s*$/, '').replace(/^\n+/, '');
slides = slides.replace(/(<section\b[^>]*class="[^"]*?)\s+active\b/, '$1').trimEnd() + '\n';

// --- deck.css: luật CSS không có trong framework (luật trùng tên nhưng khác nội dung → theo framework)
const fwCss = ['base.css', 'components/blocks.css', 'components/k-card.css', 'components/anim-lab.css', 'components/clinic.css',
  'components/arena.css', 'components/story-gen.css', 'components/quiz.css', 'components/checklist.css', 'components/award.css']
  .map(p => readFileSync(join(ROOT, 'framework', p), 'utf8')).join('\n');
const fwRules = new Map(splitCss(fwCss).map(r => [r.sel, r.body.replace(/\s+/g, ' ').trim()]));
const styleSrc = (html.match(/<style>([\s\S]*?)<\/style>/) || ['', ''])[1];
const kept = [], dropped = [];
for (const r of splitCss(styleSrc)) {
  const same = fwRules.get(r.sel);
  if (same === undefined) kept.push(r.raw);
  else if (same !== r.body.replace(/\s+/g, ' ').trim()) dropped.push(r.sel);
}

// --- deck.js: script trừ engine + component dùng chung
const scriptSrc = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');
const stmts = splitStatements(scriptSrc);
const keptJs = [], droppedJs = [];
for (const s of stmts) (isEngineStatement(s) ? droppedJs : keptJs).push(s);
const dedent = s => { const pad = Math.min(...s.split('\n').filter(l => l.trim()).map(l => l.match(/^ */)[0].length)); return s.split('\n').map(l => l.slice(pad)).join('\n'); };
const js = keptJs.length ? dedent(keptJs.join('\n')).trim() + '\n' : '';

mkdirSync(outDir, { recursive: true });
const data = { file: `${name}.html`, title, week: Number(week), session: sessionNum, type };
writeFileSync(join(outDir, 'deck.json'), JSON.stringify(data, null, 2) + '\n');
writeFileSync(join(outDir, 'slides.html'), slides);
if (kept.length) writeFileSync(join(outDir, 'deck.css'), kept.join('\n') + '\n');
if (js) writeFileSync(join(outDir, 'deck.js'), js);
console.log(`${name}: type=${type}; CSS giữ ${kept.length} luật, theo framework ${dropped.length} luật khác biệt; JS giữ ${keptJs.length}/${stmts.length} câu lệnh`);
if (dropped.length) console.log('  CSS khác framework (đã bỏ): ' + dropped.join(' | '));
console.log('  JS đã bỏ: ' + droppedJs.map(s => s.trim().split('\n')[0].slice(0, 70)).join(' ‖ '));
