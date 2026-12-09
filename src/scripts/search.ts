// Site search (December 9, 2026). Loads /search-index.json the first time search opens, then matches as you type:
// every word must appear somewhere; title matches rank first. Accents and capitals are ignored.

type Item = { k: string; t: string; m: string; h: string; s: string };
let index: Item[] | null = null;
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

async function loadIndex() {
  if (!index) index = (await fetch('/search-index.json').then((r) => r.json())) as Item[];
  return index;
}

function search(items: Item[], query: string) {
  const words = norm(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return items
    .filter((i) => words.every((w) => i.s.includes(w)))
    .map((i) => {
      const title = norm(i.t);
      return { i, score: (title.startsWith(words[0]) ? 4 : 0) + words.filter((w) => title.includes(w)).length * 2 };
    })
    .sort((a, b) => b.score - a.score || a.i.t.localeCompare(b.i.t))
    .map((r) => r.i);
}

export function initSearch() {
  const dialog = document.getElementById('search') as HTMLDialogElement | null;
  if (!dialog) return;
  const input = dialog.querySelector<HTMLInputElement>('[data-search-input]')!;
  const list = dialog.querySelector<HTMLUListElement>('[data-search-results]')!;
  const count = dialog.querySelector<HTMLElement>('[data-search-count]')!;
  let opener: HTMLElement | null = null;

  const render = (items: Item[], query: string) => {
    const shown = items.slice(0, 20);
    list.replaceChildren(
      ...shown.map((item) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = item.h;
        a.className = 'flex flex-col gap-0.5 rounded-lg px-3 py-2.5 hover:bg-paper-shade focus-visible:bg-paper-shade';
        const kind = Object.assign(document.createElement('span'), { textContent: item.k });
        kind.className = 'font-mono text-[11px] uppercase tracking-wider text-ink-soft';
        const title = Object.assign(document.createElement('span'), { textContent: item.t });
        title.className = 'font-display text-lg font-bold leading-snug';
        const meta = Object.assign(document.createElement('span'), { textContent: item.m });
        meta.className = 'text-sm text-ink-soft';
        a.append(kind, title, meta);
        li.append(a);
        return li;
      }),
    );
    count.textContent = !query.trim()
      ? ''
      : items.length === 0
        ? `No results for "${query.trim()}".`
        : `${items.length} ${items.length === 1 ? 'result' : 'results'}${items.length > 20 ? ', showing the first 20' : ''}.`;
  };

  const open = async () => {
    opener = document.activeElement as HTMLElement | null;
    dialog.showModal();
    input.focus();
    input.select();
    render(search(await loadIndex(), input.value), input.value);
  };

  document.querySelectorAll('[data-search-open]').forEach((b) => b.addEventListener('click', open));
  dialog.querySelector('[data-search-close]')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => opener?.focus());
  // A click on the dark backdrop closes it.
  dialog.addEventListener('click', (e) => e.target === dialog && dialog.close());

  input.addEventListener('input', async () => render(search(await loadIndex(), input.value), input.value));

  // One press of Escape closes search (a search field would otherwise just clear its text first).
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      dialog.close();
    }
  });

  // Arrow keys move between the search field and the results.
  dialog.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const links = [...list.querySelectorAll<HTMLAnchorElement>('a')];
    if (!links.length) return;
    e.preventDefault();
    const at = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === 'ArrowDown') links[Math.min(at + 1, links.length - 1)].focus();
    else if (at <= 0) input.focus();
    else links[at - 1].focus();
  });
  dialog.querySelector('[data-search-form]')!.addEventListener('submit', (e) => {
    // Enter in the search field opens the first result.
    e.preventDefault();
    list.querySelector('a')?.click();
  });

  // "/" opens search from anywhere, unless someone is typing in a field.
  document.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    if (e.key !== '/' || e.metaKey || e.ctrlKey || dialog.open || t.closest('input, textarea, select, [contenteditable]')) return;
    e.preventDefault();
    open();
  });
}
