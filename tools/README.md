# Quy trình build slide

File `tuan-*.html` ở thư mục gốc là **bản build** — không sửa trực tiếp. Nguồn nằm ở `decks/<tên>/`, phần dùng chung ở `framework/`.

```
decks/tuan-16-buoi-31/
  deck.json     # file, title, week, session, type (hoc | bai-tap | dac-biet), brandSub?, arenas, quizzes, slots
  slides.html   # các <section class="slide"> (không cần class active)
  deck.css      # (tùy chọn) CSS riêng của deck
  deck.js       # (tùy chọn) lab riêng của deck, tự bọc trong IIFE khi build
framework/
  shell.html  base.css  engine.js  components/*.css|js  scratch-blocks-vi.json
```

## Lệnh

| Việc | Lệnh |
|---|---|
| Build 1 deck / tất cả | `node tools/build.mjs tuan-16-buoi-31` · `node tools/build.mjs` |
| Kiểm tra bản build khớp nguồn | `node tools/build.mjs --check` |
| Lint (chữ khối lệnh, thành phần bắt buộc, AGENTS.md) | `node tools/lint.mjs tuan-16-buoi-31` |
| Test trình duyệt 1366×768 + 1920×1080, chụp ảnh | `python tools/test-decks.py tuan-16-buoi-31.html --shots D:/Temp/shots [--jobs 4]` |
| Chuyển deck HTML cũ sang `decks/` | `node tools/extract.mjs tuan-x-buoi-y.html [--type hoc] [--force]` |
| Sinh lại từ điển khối từ `framework/l10n/` | `node tools/gen-blocks.mjs` |

Test cần Python + Playwright (`channel="chrome"`); trên Windows đặt `PYTHONIOENCODING=utf-8`.
Sau khi test phải **xem ảnh** các slide có lab, Bác sĩ, Tổng kết.

## Component dùng markup dữ liệu

| Component | Markup trong `slides.html` | Dữ liệu `deck.json` |
|---|---|---|
| Đúng/Sai | `<div data-arena="main"></div>` | `arenas.main = { rule?, items: [{ emoji, text, sub, answer: true/false, explain }] }` (6–7 câu, xen kẽ) |
| Quiz | `<div data-quiz="main"></div>` | `quizzes.main = { name, questions: [{ q, opts[4], ans, explain }], titles: { high, mid, low }, trophy?, finale? }` — `q` không ghi số thứ tự |
| Máy gợi ý | `<div data-slot="ui"></div>` | `slots.ui = { title, button?, labels[3], reels[3][], banner: "…{0}…{1}…{2}" }` |
| Checklist bấm | `<ul class="checklist interactive" id="X" data-checklist data-done="…">` + `[data-check-fill="X"]`, `[data-check-status="X"]` | — |
| Thẻ kiến thức / Bác sĩ / Huy hiệu | `.k-card .btn-reveal`, `.clinic-card .btn-cure`, `.award` | — (luôn tự chạy) |

Nội dung có sẵn bên trong `data-arena` / `data-quiz` / `data-slot` được giữ lại, đặt sau phần component sinh ra.
Khối chú thích không phải khối Scratch thật: `<div class="block control note">(… của em đặt ở đây)</div>`.

## Helper toàn cục cho `deck.js`

`sleep(ms)`, `pickRandom(arr)`, `shuffle(arr)`, `bumpEl(el, cls)`, `createRunGuard()` → `{ next, cancel, alive }`,
`onClick(idOrEl, handler)` (tự `stopPropagation`), `Deck = { data, slides, total, goTo, next, prev, current, onChange(fn) }`.
Phần tử có lớp trong danh sách `INTERACTIVE` của `engine.js` (hoặc `[data-interactive]`) không làm nhảy slide khi bấm.
