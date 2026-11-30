// Chuẩn hóa chữ khối lệnh để so với mẫu chính thức (framework/scratch-blocks-vi.json).
import { classesOf, hasClass, textContent } from './html.mjs';

const ICON_PREFIX = /^(✏️|🖊️|🎵|🎶|🥁)\s*/u;

/** "đi tới điểm x: [0] y: (-120)" → "đi tới điểm x: % y: %" */
export function normalizeBlock(text) {
  let t = text.replace(/\u00a0/g, ' ').replace(/\uFE0F/g, '').trim().replace(ICON_PREFIX, '');
  t = t.replace(/🏳|🏴|🚩|↻|↺|⟳|⟲/gu, '%').replace(/%\d/g, '%');
  t = t.replace(/(?<![\p{L}\p{N}%])-?\d+(?:[.,]\d+)?(?![\p{L}\p{N}])/gu, '%');
  // Bỏ tham số lồng (ngoặc tròn/vuông, chuỗi, điều kiện <…> kể cả <(a) < (b)>), lặp đến khi ổn định.
  for (let prev; prev !== t;) {
    prev = t;
    t = t.replace(/"[^"]*"|“[^”]*”|\[[^\]]*\]|\([^()]*\)/g, '%');
    t = t.replace(/<\s*%\s*[<>=]\s*%\s*>/g, '%');
    t = t.replace(/<[^<>]*>/g, '%');
  }
  t = t.replace(/\s*%\s*/g, ' % ').replace(/\s+\?/g, '?').replace(/\s+/g, ' ').trim().toLowerCase();
  t = t.replace(/%(\s*%)+/g, '%');
  return t;
}

/** Chữ phần đầu của một .block: dừng ở .c-body đầu tiên, thay .block-arg bằng %. */
export function blockHeadText(node) {
  let out = '';
  for (const ch of node.children) {
    if (ch.text !== undefined) { out += ch.text; continue; }
    const cls = classesOf(ch);
    if (cls.includes('c-body')) break;
    if (cls.includes('block')) { out += ' '; continue; }
    if (cls.includes('block-arg') || cls.includes('rep') || cls.includes('bool')) out += ' % ';
    else if (cls.includes('block-head')) out += blockHeadText(ch);
    else out += textContent(ch);
  }
  return out;
}

/** Các nhãn giữa của khối chữ C nhiều nhánh (vd "nếu không thì"): .block-head nằm sau .c-body đầu tiên. */
export function blockMidHeads(node) {
  const heads = [];
  let afterBody = false;
  for (const ch of node.children) {
    if (!ch.tag) continue;
    if (hasClass(ch, 'c-body')) afterBody = true;
    else if (afterBody && hasClass(ch, 'block-head')) heads.push(blockHeadText(ch));
  }
  return heads;
}

/** Danh sách giá trị .block-arg trực tiếp của khối (không tính khối con). */
export function blockArgs(node) {
  const args = [];
  for (const ch of node.children) {
    if (!ch.tag || hasClass(ch, 'c-body') || hasClass(ch, 'block')) continue;
    if (hasClass(ch, 'block-arg')) args.push(textContent(ch).replace(/\s*(▾|▼|\bv)\s*$/u, '').trim());
    else if (hasClass(ch, 'block-head')) args.push(...blockArgs(ch));
  }
  return args;
}

const NOT_BLOCK = new Set(['blocks-container', 'block-arg', 'block-head', 'block-label', 'blocks-wrap']);
export const isBlock = node => !!node.tag && classesOf(node).includes('block') && !classesOf(node).some(c => NOT_BLOCK.has(c) && c !== 'block');
