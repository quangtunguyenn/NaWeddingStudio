'use client';
import { useEffect, useRef } from 'react';
import { useScene, whenIdle } from '@/lib/gsap';
import { startSatin } from '@/lib/satin';
import { prices, vnd } from '@/lib/data';
import Ask from './Ask';
import Cut from './Cut';

/** Lụa bạc ở sau cùng, chữ lớn ở giữa, cô dâu chú rể đứng trước, nét bút lông phủ ngoài. */
export default function Hero() {
  const root = useRef<HTMLElement>(null), cv = useRef<HTMLCanvasElement>(null);
  const satin = useRef({ scroll: 0 });
  useEffect(() => {
    let stop: (() => void) | undefined, live = true;
    whenIdle().then(() => { if (live) stop = startSatin(cv.current!, satin.current); });
    return () => { live = false; stop?.(); };
  }, []);
  // Màn mở đầu viết bằng CSS (globals.css) để chạy ngay, không chờ JavaScript
  useScene(root, ({ gsap }) => {
    const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: .5 };
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: st })
      .to('.w1', { xPercent: -38 }, 0).to('.w2', { xPercent: 38 }, 0).to('.script', { yPercent: () => (innerHeight <= 560 ? 20 : -70) }, 0)
      .to('.layer', { scale: () => (innerWidth <= 820 || innerHeight >= innerWidth ? 1 : 1.12), yPercent: 5 }, 0).to(satin.current, { scroll: 1 }, 0);
  });
  return (
    <section className="hero" id="dau-trang" ref={root}>
      <canvas ref={cv} aria-hidden="true" />
      <h1 aria-label="Ngày cưới trọn vẹn"><span className="w1 disp" aria-hidden="true"><i>Ngày</i></span> <span className="w2 disp" aria-hidden="true"><i>cưới</i></span> <span className="script" aria-hidden="true">trọn vẹn</span></h1>
      <div className="layer"><Cut id={60} className="duo" alt="Chú rể bưng tráp cau, cô dâu đội nón quai thao mỉm cười, cả hai mặc cổ phục gấm thêu" view="(max-width:820px) 100vw, (max-aspect-ratio:1/1) 100vw, 56vw" eager /></div>
      <div className="say"><p>Makeup, váy cưới, vest, áo dài và ảnh cổng. Na chuẩn bị cùng một nơi cho cô dâu chú rể ở Đức Trọng và Đơn Dương.</p>
        <Ask>Đặt lịch tư vấn</Ask></div>
      <a className="tag" href="#bang-gia"><span>Trọn gói ngày cưới</span><b>{vnd(prices[0].price)}</b></a>
    </section>
  );
}
