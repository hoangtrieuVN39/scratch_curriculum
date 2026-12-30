// Ghép decks/<tên>/ + framework/ → <tên>.html tự chứa ở thư mục gốc.
// Dùng: node tools/build.mjs            (build tất cả)
//       node tools/build.mjs tuan-16-buoi-31 tuan-3-buoi-6
//       node tools/build.mjs --check     (không ghi; báo lỗi nếu file .html lệch với nguồn)
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { ROOT, DECKS_DIR, loadDeck } from './lib/deck.mjs';

const FW = join(ROOT, 'framework');
const read = p => readFileSync(join(FW, p), 'utf8').replace(/\r\n/g, '\n');
// Component: [regex phát hiện CSS cần nhúng, regex phát hiện cần JS dùng chung (null = không có JS)]
// JS chỉ nhúng khi deck dùng markup dữ liệu (data-arena / data-quiz / data-slot / data-checklist).
const COMPONENTS = {
  'blocks': [/class="[^"]*\b(block|blocks-container)\b/, null],
  'k-card': [/\bk-card\b/, /\bbtn-reveal\b/],
  'anim-lab': [/\banim-lab\b/, null],
  'clinic': [/\bclinic-card\b/, /\bbtn-cure\b/],
  'arena': [/data-arena=|\barena-wrap\b|\bbtn-arena\b/, /data-arena=/],
  'quiz': [/data-quiz=|\bquiz-arena\b/, /data-quiz=/],
  'story-gen': [/data-slot=|\bstory-gen\b/, /data-slot=/],
  'checklist': [/\bchecklist\b/, /data-checklist\b/],
  'award': [/class="[^"]*\baward\b/, /class="[^"]*\baward\b/],
};

const escapeHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const indent = (s, pad) => s.split('\n').map(l => (l ? pad + l : l)).join('\n');

export function buildDeck(name) {
  const deck = loadDeck(name);
  const source = deck.slides + '\n' + deck.js;
  const used = Object.keys(COMPONENTS).filter(c => COMPONENTS[c][0].test(source));
  // Keep collection decks portable by embedding their local WebP illustrations.
  const deckCss = deck.css.replace(/url\("\.\/assets\/([a-z0-9_-]+\.webp)"\)/g, (_, filename) => {
    const asset = readFileSync(join(deck.dir, 'assets', filename));
    return `url("data:image/webp;base64,${asset.toString('base64')}")`;
  });
  const style = [read('base.css'), ...used.map(c => read(`components/${c}.css`)), deckCss && `/* deck.css */\n${deckCss}`]
    .filter(Boolean).join('\n');
  const withJs = used.filter(c => COMPONENTS[c][1]?.test(deck.slides));
  const script = [read('engine.js'), ...withJs.map(c => read(`components/${c}.js`)),
    deck.js && `/* deck.js */\n(() => {\n${deck.js.trimEnd()}\n})();`].filter(Boolean).join('\n');
  const total = (deck.slides.match(/<section\b[^>]*\bclass="[^"]*\bslide\b/g) || []).length;
  const data = { ...deck.data, brandSub: deck.data.brandSub || `· Tuần ${deck.data.week} · Buổi ${deck.data.session}` };
  const fill = { TITLE: escapeHtml(deck.data.title), STYLE: indent(style, '    '), SLIDES: deck.slides.trimEnd(), SCRIPT: script,
    TOTAL: String(total), DECK_DATA: JSON.stringify(data).replace(/<\//g, '<\\/') };
  let html = read('shell.html').replace(/\{\{(TITLE|STYLE|SLIDES|SCRIPT|TOTAL|DECK_DATA)\}\}/g, (_, k) => fill[k]);
  const hash = createHash('sha1').update(html).digest('hex').slice(0, 10);
  html = html.replace('{{GENERATED}}', `GENERATED bởi tools/build.mjs từ decks/${name}/ — KHÔNG sửa trực tiếp file này. hash:${hash}`);
  return { file: deck.data.file || `${name}.html`, html, total, used };
}

if (process.argv[1] && process.argv[1].endsWith('build.mjs')) {
  const args = process.argv.slice(2);
  const check = args.includes('--check');
  const names = args.filter(a => !a.startsWith('--')).map(a => a.replace(/\.html$/, '').replace(/^decks[\\/]/, ''));
  const all = names.length ? names : readdirSync(DECKS_DIR).filter(n => existsSync(join(DECKS_DIR, n, 'deck.json')));
  let stale = 0;
  for (const name of all) {
    const { file, html, total, used } = buildDeck(name);
    const out = join(ROOT, file);
    const old = existsSync(out) ? readFileSync(out, 'utf8').replace(/\r\n/g, '\n') : '';
    if (check) {
      if (old !== html) { stale++; console.log(`LỆCH  ${file} — chạy node tools/build.mjs ${name}`); }
      continue;
    }
    if (old !== html) {
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, html);
    }
    console.log(`${old === html ? 'giữ ' : 'ghi '} ${file}  ${total} slide  [${used.join(', ')}]`);
  }
  if (stale) process.exit(1);
}
