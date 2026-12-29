'use client';
import { useSyncExternalStore } from 'react';

// Lựa chọn dùng chung toàn trang: bảng giá, trang phục và form đặt lịch luôn khớp nhau
const EMPTY: string[] = [];
function list(initial: string[]) {
  let cur = initial;
  const subs = new Set<() => void>();
  const put = (v: string[]) => { cur = v; subs.forEach(f => f()); };
  return {
    use: () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f); }; }, () => cur, () => initial.length ? initial : EMPTY),
    toggle: (id: string) => put(cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id]),
    add: (id: string) => { if (!cur.includes(id)) put([...cur, id]); },
  };
}
export const services = list(['tron-goi']);
export const outfits = list([]);
