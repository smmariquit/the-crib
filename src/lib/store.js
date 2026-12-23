export const API = import.meta.env.DEV ? 'http://localhost:8790' : 'https://mc.stimmie.dev';
export const RANKS = {
  epic: { name: 'Epic', price: 99, term: 'for 30 days' },
  legend: { name: 'Legend', price: 500, term: 'forever' },
  mythic: { name: 'Mythic', price: 1000, term: 'forever' },
};
export const MAX_ITEMS = 10;
export const peso = (n) => '₱' + n.toLocaleString('en-PH');

const KEY = 'crib-store';
export function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && Array.isArray(s.items)) {
      return { me: typeof s.me === 'string' ? s.me : null, items: s.items.filter((i) => i && Object.hasOwn(RANKS, i.rank) && typeof i.player === 'string') };
    }
  } catch {}
  return { me: null, items: [] };
}
export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
}

export async function post(path, body) {
  let res, data;
  try {
    res = await fetch(API + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    data = await res.json();
  } catch {
    throw new Error("I couldn't reach the server. Try again in a minute.");
  }
  if (!res.ok) throw new Error(data.error || 'Something broke. Try again in a minute.');
  return data;
}

/** Tiny element builder. Player names only ever go in as text. */
export function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}
