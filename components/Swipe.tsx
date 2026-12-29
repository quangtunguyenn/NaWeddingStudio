'use client';
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';

/** Màn hình cảm ứng nhỏ: vuốt ngang thay cho cuộn. Khớp với điều kiện cùng tên trong globals.css. */
export const SWIPE = '(max-width:820px),(max-aspect-ratio:1/1),(max-height:560px)';

/** Vuốt ngang: ảnh đi theo ngón tay, thả quá 45px thì sang món kế. */
export function useSwipe<T extends HTMLElement>(go: (d: number) => void) {
  const box = useRef<T>(null), from = useRef<number | null>(null), moved = useRef(false);
  const [used, setUsed] = useState(false);
  // Lần đầu nhìn thấy: ảnh khẽ lắc sang bên để khách biết là vuốt được
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { box.current?.classList.add('seen'); io.disconnect(); } }, { threshold: .6 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);
  const step = (d: number) => { setUsed(true); go(d); };
  const drop = () => { from.current = null; box.current?.classList.remove('drag'); box.current?.style.removeProperty('--x'); };
  const on = {
    onPointerDown: (e: PointerEvent) => { moved.current = false; if (e.isPrimary) from.current = e.clientX; },
    onPointerMove: (e: PointerEvent) => {
      if (from.current === null) return;
      if (e.pointerType === 'mouse' && !e.buttons) return drop();
      const d = e.clientX - from.current;
      if (Math.abs(d) > 8) { moved.current = true; box.current?.classList.add('drag'); box.current?.style.setProperty('--x', `${d * .6}px`); }
    },
    onPointerUp: (e: PointerEvent) => { if (from.current === null) return; const d = e.clientX - from.current; drop(); if (Math.abs(d) > 45) step(d < 0 ? 1 : -1); },
    onPointerCancel: drop,
    // Vừa vuốt xong thì không tính là bấm vào ảnh
    onClickCapture: (e: MouseEvent) => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; } },
  };
  return { box, on, step, used };
}

/** Hai nút qua lại và dòng nhắc vuốt; vuốt hoặc bấm một lần thì dòng nhắc đổi thành số thứ tự. */
export function Arrows({ step, used, at, n, what }: { step: (d: number) => void; used: boolean; at: number; n: number; what: string }) {
  return (
    <div className="swipe">
      {([[-1, `${what} trước`, 'M15 5l-7 7 7 7'], [1, `${what} tiếp theo`, 'M9 5l7 7-7 7']] as const).map(([d, l, p]) =>
        <button key={d} type="button" aria-label={l} onClick={() => step(d)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={p} /></svg></button>)}
      <p className="hint">{used ? <span>{at + 1} / {n}</span> : <><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11.500V5.250a1.500 1.500 0 0 1 3 0V11l5.200 1.050A2.250 2.250 0 0 1 19 14.300c0 3.900-1.900 6.700-5.500 6.700-2.700 0-4-1.200-5.200-3.200L5.700 13.900c-.9-1.500 1-2.700 2.100-1.500L9 13.700" /></svg><span>Vuốt sang để xem tiếp</span></>}</p>
    </div>
  );
}
