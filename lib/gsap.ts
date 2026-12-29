'use client';
import { useEffect, type RefObject } from 'react';
import type { ScrollTrigger as ST } from 'gsap/ScrollTrigger';

type Gsap = typeof import('gsap').gsap;
type Kit = { gsap: Gsap; ScrollTrigger: typeof ST };

/** Chờ trang mở xong và máy rảnh (hoặc khách bắt đầu cuộn, chạm) rồi mới tải GSAP, để lần hiện đầu tiên không bị chặn. */
let idle: Promise<void> | undefined, kit: Promise<Kit> | undefined, queue: Promise<unknown> = Promise.resolve();
export const whenIdle = () => (idle ??= new Promise<void>(done => {
  const evs = ['scroll', 'pointerdown', 'keydown'] as const;
  const go = () => { evs.forEach(e => removeEventListener(e, go)); done(); };
  evs.forEach(e => addEventListener(e, go, { passive: true, once: true }));
  const rest = () => ('requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 300));
  if (scrollY > 0) go(); else if (document.readyState === 'complete') rest(); else addEventListener('load', rest, { once: true });
}));
const load = () => (kit ??= whenIdle().then(() => Promise.all([import('gsap'), import('gsap/ScrollTrigger')])).then(([g, s]) => {
  g.gsap.registerPlugin(s.ScrollTrigger);
  return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger };
}));

/** Mốc bắt đầu cho phần được giữ lại khi cuộn: ngay dưới thanh menu cố định. */
export const underBar = () => `top ${getComputedStyle(document.documentElement).getPropertyValue('--bar').trim() || '0px'}`;

/** Dựng hiệu ứng cuộn cho một phần. Mỗi phần chạy ở một nhịp riêng nên không tạo tác vụ dài. */
export function useScene(root: RefObject<HTMLElement | null>, build: (k: Kit) => void) {
  useEffect(() => {
    let live = true, ctx: ReturnType<Gsap['context']> | undefined;
    queue = queue.then(load).then(k => new Promise<void>(next => setTimeout(() => {
      try { if (live && root.current) ctx = k.gsap.context(() => build(k), root.current); } finally { next(); }
    }))).catch(e => console.warn('Hiệu ứng cuộn:', e));
    return () => { live = false; ctx?.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
