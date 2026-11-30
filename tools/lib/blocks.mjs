// Chuẩn hóa chữ khối lệnh để so với mẫu chính thức (framework/scratch-blocks-vi.json).
import { classesOf, hasClass, textContent } from './html.mjs';

const ICON_PREFIX = /^(✏️|🖊️|🎵|🎶|🥁)\s*/u;

/** "đi tới điểm x: [0] y: (-120)" → "đi tới điểm x: % y: %" */
export function normalizeBlock(text) {
  let t = text.replace(/\u00a0/g, ' ').replace(/\uFE0F/g, '').trim().replace(ICON_PREFIX, '');
  t = t.replace(/🏳|🏴|🚩/gu, '%').replace(/%\d/g, '%');
  t = t.replace(/"[^"]*"|“[^”]*”|\[[^\]]*\]|<[^<>]*>|\([^()]*\)/g, '%');
  t = t.replace(/(?<![\p{L}\p{N}%])-?\d+(?:[.,]\d+)?(?![\p{L}\p{N}])/gu, '%');
  t = t.replace(/\s*%\s*/g, ' % ').replace(/\s+\?/g, '?').replace(/\s+/g, ' ').trim().toLowerCase();
  t = t.replace(/%(\s*%)+/g, '%');
  return t;
}

/** Chữ phần đầu của một .block: bỏ .c-body (khối con), thay .block-arg bằng %. */
export function blockHeadText(node) {
  let out = '';
  for (const ch of node.children) {
    if (ch.text !== undefined) { out += ch.text; continue; }
    const cls = classesOf(ch);
    if (cls.includes('c-body') || cls.includes('block')) { out += ' '; continue; }
    if (cls.includes('block-arg')) out += ' % ';
    else if (cls.includes('block-head')) out += blockHeadText(ch);
    else out += textContent(ch);
  }
  return out;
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
