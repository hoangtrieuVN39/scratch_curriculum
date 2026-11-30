// Trình phân tích HTML tối giản (không phụ thuộc thư viện ngoài) — đủ cho slides.html do người viết tay.
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const RAW = new Set(['script', 'style']);
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', larr: '←', rarr: '→', uarr: '↑', darr: '↓', times: '×', hellip: '…', mdash: '—', ndash: '–', middot: '·', le: '≤', ge: '≥', ne: '≠' };

export function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

function parseAttrs(src) {
  const attrs = {};
  for (const m of src.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    attrs[m[1].toLowerCase()] = decodeEntities(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return attrs;
}

/** Trả về cây { tag, attrs, children, line } ; nút văn bản: { text, line }. */
export function parseHTML(html) {
  const root = { tag: '#root', attrs: {}, children: [], line: 1 };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:\s+[^\s=/>]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>/g;
  let last = 0, m;
  const lineAt = (() => { let pos = 0, line = 1; return idx => { for (; pos < idx; pos++) if (html.charCodeAt(pos) === 10) line++; return line; }; })();
  while ((m = re.exec(html))) {
    const top = stack[stack.length - 1];
    if (m.index > last) top.children.push({ text: decodeEntities(html.slice(last, m.index)), line: lineAt(last) });
    last = re.lastIndex;
    if (m[0].startsWith('<!--')) continue;
    if (m[1]) {
      const tag = m[1].toLowerCase();
      const at = stack.map(n => n.tag).lastIndexOf(tag);
      if (at > 0) stack.length = at;
      continue;
    }
    const tag = m[2].toLowerCase();
    const node = { tag, attrs: parseAttrs(m[3] || ''), children: [], line: lineAt(m.index) };
    top.children.push(node);
    if (RAW.has(tag)) {
      const end = html.toLowerCase().indexOf(`</${tag}`, last);
      const stop = end < 0 ? html.length : end;
      node.children.push({ text: html.slice(last, stop), line: lineAt(last) });
      re.lastIndex = last = html.indexOf('>', stop) + 1 || html.length;
      continue;
    }
    if (!VOID.has(tag) && !m[4]) stack.push(node);
  }
  if (last < html.length) stack[stack.length - 1].children.push({ text: decodeEntities(html.slice(last)), line: lineAt(last) });
  return root;
}

export const classesOf = node => (node.attrs?.class || '').split(/\s+/).filter(Boolean);
export const hasClass = (node, c) => classesOf(node).includes(c);

export function* walk(node) {
  yield node;
  for (const ch of node.children || []) if (ch.tag) yield* walk(ch);
}

export function textContent(node) {
  if (node.text !== undefined) return node.text;
  return (node.children || []).map(textContent).join('');
}
