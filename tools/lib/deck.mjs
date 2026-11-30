import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DECKS_DIR = join(ROOT, 'decks');

const readOpt = p => (existsSync(p) ? readFileSync(p, 'utf8').replace(/\r\n/g, '\n') : '');

/** Đọc decks/<name>/: deck.json (bắt buộc), slides.html (bắt buộc), deck.css, deck.js (tùy chọn). */
export function loadDeck(name) {
  const dir = join(DECKS_DIR, name);
  if (!existsSync(join(dir, 'deck.json'))) throw new Error(`Không có ${dir}/deck.json`);
  return {
    name, dir,
    data: JSON.parse(readFileSync(join(dir, 'deck.json'), 'utf8')),
    slides: readFileSync(join(dir, 'slides.html'), 'utf8').replace(/\r\n/g, '\n'),
    css: readOpt(join(dir, 'deck.css')),
    js: readOpt(join(dir, 'deck.js')),
  };
}
