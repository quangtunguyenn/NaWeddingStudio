'use client';
import { useEffect } from 'react';
import { whenIdle } from '@/lib/gsap';

/** Nạp trước ảnh trong khoảng ba màn hình sắp tới, để cuộn nhanh không gặp khoảng trống mà không tải thừa cả trang. */
export default function Warm() {
  useEffect(() => {
    let io: IntersectionObserver | undefined, live = true;
    whenIdle().then(() => {
      if (!live) return;
      io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        io!.unobserve(e.target);
        e.target.querySelectorAll<HTMLImageElement>('img[loading=lazy]').forEach(i => { i.loading = 'eager'; });
      }), { rootMargin: '0px 0px 300% 0px' });
      document.querySelectorAll('main section:not(.wall), .wall .row button, footer .lead').forEach(x => io!.observe(x));
    });
    return () => { live = false; io?.disconnect(); };
  }, []);
  return null;
}
