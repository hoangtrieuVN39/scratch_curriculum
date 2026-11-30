// Sinh framework/scratch-blocks-vi.json từ bản dịch Scratch chính thức (framework/l10n/vi.json, vi-ext.json).
// Chạy: node tools/gen-blocks.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { normalizeBlock } from './lib/blocks.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const vi = JSON.parse(readFileSync(join(root, 'framework/l10n/vi.json'), 'utf8'));
const ext = JSON.parse(readFileSync(join(root, 'framework/l10n/vi-ext.json'), 'utf8'));

const CATEGORY_BY_PREFIX = {
  MOTION: 'motion', LOOKS: 'looks', SOUND: 'sound', EVENT: 'event', CONTROL: 'control',
  SENSING: 'sensing', OPERATORS: 'operator', DATA: 'variable', PROCEDURES: 'define',
  pen: 'pen', music: 'music'
};
// Khóa là mục menu / chú thích, không phải chữ của khối.
const NOT_A_BLOCK = /(_ALL|_THIS|_OTHER|_MYSELF|_SPACE|_LEFT|_RIGHT|_UP|_DOWN|_ANY|_MOUSEPOINTER|_EDGE|_RANDOMPOSITION|_POINTER|_STAGE|_COLOR|_FISHEYE|_WHIRL|_PIXELATE|_MOSAIC|_BRIGHTNESS|_GHOST|_FRONT|_BACK|_FORWARD|_BACKWARD|_NUMBER|_NAME|_LEFTRIGHT|_DONTROTATE|_ALLAROUND|_PITCH|_PAN|_TIMER|_LOUDNESS|_YEAR|_MONTH|_DATE|_DAYOFWEEK|_HOUR|_MINUTE|_SECOND|_DRAGGABLE|_NOTDRAGGABLE|_DEFAULT\w*|_INFO|_TOOLTIP|_ADD|_RENAME\w*|_DELETE_\w+|^NEW_\w+|^PROCEDURES_(?!DEFINITION)\w+|_CATEGORY\w*|_MENU\w*)$/;

const templates = {};
function add(id, text, category) {
  const key = normalizeBlock(text);
  if (!key || templates[key]) return;
  templates[key] = { id, text: text.trim(), category };
}
for (const [id, text] of Object.entries(vi)) {
  const prefix = id.split('_')[0];
  if (!CATEGORY_BY_PREFIX[prefix] || NOT_A_BLOCK.test(id) || typeof text !== 'string') continue;
  const category = id.startsWith('DATA_') && /LIST|ITEM|ADDTO|DELETE|INSERT|REPLACE|LENGTHOF|CONTAINS/.test(id) ? 'list' : CATEGORY_BY_PREFIX[prefix];
  add(id, text, category);
}
for (const [id, text] of Object.entries(ext)) {
  const prefix = id.split('.')[0];
  if (!CATEGORY_BY_PREFIX[prefix] || !/\[[A-Z_]+\]/.test(text)) {
    // Khối không đối số của bút: Xóa tất cả, đặt bút, nhấc bút, in hình.
    if (!['pen.clear', 'pen.penDown', 'pen.penUp', 'pen.stamp'].includes(id)) continue;
  }
  add(id, text.replace(/\[[A-Z_]+\]/g, '%1'), CATEGORY_BY_PREFIX[prefix]);
}
// Khối mũ cờ xanh: chữ chính thức "Khi bấm vào %1" với %1 là biểu tượng cờ.
add('EVENT_WHENFLAGCLICKED', vi.EVENT_WHENFLAGCLICKED, 'event');
// "dừng lại" luôn kèm menu [tất cả / kịch bản này / các đoạn lệnh khác của nhân vật].
add('CONTROL_STOP', vi.CONTROL_STOP + ' %1', 'control');

const menus = {
  stop: [vi.CONTROL_STOP_ALL, vi.CONTROL_STOP_THIS, vi.CONTROL_STOP_OTHER],
  keys: [vi.EVENT_WHENKEYPRESSED_SPACE, vi.EVENT_WHENKEYPRESSED_LEFT, vi.EVENT_WHENKEYPRESSED_RIGHT,
    vi.EVENT_WHENKEYPRESSED_UP, vi.EVENT_WHENKEYPRESSED_DOWN, vi.EVENT_WHENKEYPRESSED_ANY],
  cloneSelf: vi.CONTROL_CREATECLONEOF_MYSELF,
  touching: [vi.SENSING_TOUCHINGOBJECT_POINTER, vi.SENSING_TOUCHINGOBJECT_EDGE]
};

const out = { generatedBy: 'tools/gen-blocks.mjs', source: 'framework/l10n/vi.json + vi-ext.json (Scratch 3 chính thức)', menus, templates };
writeFileSync(join(root, 'framework/scratch-blocks-vi.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`scratch-blocks-vi.json: ${Object.keys(templates).length} mẫu khối`);
