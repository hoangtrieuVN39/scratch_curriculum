"""Kiểm thử deck trên trình duyệt thật (Playwright + Chrome).

Dùng:
  python tools/test-decks.py                      # mọi tuan-*.html
  python tools/test-decks.py tuan-16-buoi-31.html --shots D:/Temp/shots
  python tools/test-decks.py ... --no-click       # chỉ chụp + đo tràn

Kiểm tra mỗi deck, ở 1366x768 và 1920x1080:
  - không có pageerror / console.error (kể cả khi bấm từng nút);
  - không slide nào tràn .slide-body / .slide-main;
  - bấm mọi nút trong slide và bấm sát mép (vùng 20% hai bên) của mọi component tương tác: slide KHÔNG được đổi;
  - phím → ← Home End đổi slide đúng.
Ảnh chụp (1366x768, mỗi slide trước và sau khi bấm) lưu ở --shots để XEM bằng mắt.
"""
import argparse
import glob
import json
import os
import sys

from playwright.sync_api import sync_playwright

VIEWPORTS = [(1366, 768), (1920, 1080)]
COMPONENTS = ('.anim-lab, .game-lab, .quiz-arena, .arena-wrap, .story-gen, .clinic-card, .k-card, '
              '.award-grid, .checklist.interactive, [data-interactive]')
EDGE_RATIO = 0.2
CLICK_ROUNDS = 6          # vòng bấm lặp lại để đi hết "Câu tiếp theo"
CLICK_SETTLE_MS = 120
SLIDE_SETTLE_MS = 450     # chờ hiệu ứng chuyển slide
LAB_SETTLE_MS = 1500      # chờ lab bất đồng bộ chạy xong trước khi rời slide

OVERFLOW_JS = """() => {
  const s = document.querySelectorAll('.slide')[Deck.current];
  const out = [];
  for (const el of s.querySelectorAll('.slide-body, .slide-main')) {
    const over = el.scrollHeight - el.clientHeight;
    if (over > 2) out.push(el.className + ' +' + over + 'px');
  }
  return out;
}"""

BUTTONS_JS = """(round) => {
  const s = document.querySelectorAll('.slide')[Deck.current];
  const btns = Array.from(s.querySelectorAll('button')).filter(b => {
    const r = b.getBoundingClientRect(), st = getComputedStyle(b);
    return !b.disabled && r.width > 0 && r.height > 0 && st.visibility !== 'hidden' && !b.dataset.tested;
  });
  btns.forEach((b, i) => b.dataset.testId = round + '-' + i);
  return btns.map(b => b.dataset.testId);
}"""

EDGE_POINTS_JS = """([sel, ratio]) => {
  const s = document.querySelectorAll('.slide')[Deck.current];
  const W = innerWidth, pts = [];
  for (const el of s.querySelectorAll(sel)) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const y = r.top + Math.min(8, r.height / 2);
    if (r.left < W * ratio) pts.push([Math.max(r.left + 3, 1), y, el.className]);
    if (r.right > W * (1 - ratio)) pts.push([Math.min(r.right - 3, W - 1), y, el.className]);
  }
  return pts;
}"""


def test_deck(browser, path, shots, do_click):
    name = os.path.splitext(os.path.basename(path))[0]
    problems = []
    for vw, vh in VIEWPORTS:
        page = browser.new_page(viewport={'width': vw, 'height': vh})
        errors = []
        page.on('pageerror', lambda e: errors.append('pageerror: ' + str(e)))
        page.on('console', lambda m: errors.append('console.error: ' + m.text) if m.type == 'error' else None)
        page.goto('file:///' + os.path.abspath(path).replace('\\', '/'))
        page.wait_for_timeout(300)
        total = page.evaluate('Deck.total')
        tag = f'{vw}x{vh}'
        # Phím tắt
        page.keyboard.press('End'); page.wait_for_timeout(50)
        if page.evaluate('Deck.current') != total - 1: problems.append(f'{tag}: phím End không tới slide cuối')
        page.keyboard.press('Home'); page.wait_for_timeout(50)
        page.keyboard.press('ArrowRight'); page.wait_for_timeout(50)
        if page.evaluate('Deck.current') != 1: problems.append(f'{tag}: phím → không sang slide 2')
        page.keyboard.press('ArrowLeft')
        for i in range(total):
            page.evaluate(f'Deck.goTo({i})')
            page.wait_for_timeout(SLIDE_SETTLE_MS)
            label = f'{tag} slide {i + 1}'
            for o in page.evaluate(OVERFLOW_JS):
                problems.append(f'{label}: tràn {o}')
            first_view = vw == VIEWPORTS[0][0]
            if shots and first_view:
                page.screenshot(path=os.path.join(shots, f'{name}-{i + 1:02d}.png'))
            if not do_click:
                continue
            # Bấm sát mép component
            for x, y, cls in page.evaluate(EDGE_POINTS_JS, [COMPONENTS, EDGE_RATIO]):
                page.mouse.click(x, y)
                page.wait_for_timeout(CLICK_SETTLE_MS)
                if page.evaluate('Deck.current') != i:
                    problems.append(f'{label}: bấm mép .{cls.split()[0]} ({int(x)},{int(y)}) làm nhảy slide')
                    page.evaluate(f'Deck.goTo({i})'); page.wait_for_timeout(SLIDE_SETTLE_MS)
            # Bấm từng nút, nhiều vòng
            for rnd in range(CLICK_ROUNDS):
                ids = page.evaluate(BUTTONS_JS, rnd)
                if not ids:
                    break
                for bid in ids:
                    loc = page.locator(f'[data-test-id="{bid}"]')
                    try:
                        if not loc.is_visible() or loc.is_disabled():
                            continue
                        loc.evaluate('b => b.dataset.tested = 1')
                        loc.click(timeout=1500)
                    except Exception as e:  # nút bị thay bằng render lại
                        continue
                    page.wait_for_timeout(CLICK_SETTLE_MS)
                    if page.evaluate('Deck.current') != i:
                        problems.append(f'{label}: bấm nút [{bid}] làm nhảy slide')
                        page.evaluate(f'Deck.goTo({i})'); page.wait_for_timeout(SLIDE_SETTLE_MS)
            page.wait_for_timeout(LAB_SETTLE_MS)
            for o in page.evaluate(OVERFLOW_JS):
                problems.append(f'{label}: tràn sau khi bấm {o}')
            if shots and first_view:
                page.screenshot(path=os.path.join(shots, f'{name}-{i + 1:02d}-after.png'))
        problems.extend(f'{tag}: {e}' for e in dict.fromkeys(errors))
        page.close()
    return name, problems


def test_files(files, shots, click):
    """Một trình duyệt cho một nhóm deck; trả về [(name, probs)]."""
    out = []
    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome')
        for f in files:
            out.append(test_deck(browser, f, shots, click))
        browser.close()
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('files', nargs='*')
    ap.add_argument('--shots', default='')
    ap.add_argument('--no-click', action='store_true')
    ap.add_argument('--report', default='')
    ap.add_argument('--jobs', type=int, default=1, help='số trình duyệt chạy song song')
    a = ap.parse_args()
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
    files = a.files or sorted(glob.glob(os.path.join(root, 'tuan-*.html')))
    if a.shots:
        os.makedirs(a.shots, exist_ok=True)
    jobs = max(1, min(a.jobs, len(files)))
    groups = [files[i::jobs] for i in range(jobs)]
    if jobs == 1:
        results = test_files(files, a.shots, not a.no_click)
    else:
        from concurrent.futures import ProcessPoolExecutor
        with ProcessPoolExecutor(jobs) as ex:
            results = [r for rs in ex.map(test_files, groups, [a.shots] * jobs, [not a.no_click] * jobs) for r in rs]
    report, bad = {}, 0
    for name, probs in sorted(results):
        report[name] = probs
        bad += bool(probs)
        print(('LỖI ' if probs else 'OK  ') + name + (f'  ({len(probs)})' if probs else ''))
        for pr in probs[:40]:
            print('    ' + pr)
    if a.report:
        with open(a.report, 'w', encoding='utf-8') as fh:
            json.dump(report, fh, ensure_ascii=False, indent=1)
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
