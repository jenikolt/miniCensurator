// Память между днями: какие карточки спецхрана уже видели и какие дни прошли. Без сети и личных данных.
const KEY = 'censurator';
interface Saved {
  seen: string[];
  days: string[];
}
const clean = (x: unknown): string[] => (Array.isArray(x) ? x.filter((s): s is string => typeof s === 'string') : []);
export function load(): Saved {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Saved>;
    return { seen: clean(s.seen), days: clean(s.days) };
  } catch {
    return { seen: [], days: [] };
  }
}
export function save(s: Saved): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* приватный режим: просто не запомним */
  }
}
