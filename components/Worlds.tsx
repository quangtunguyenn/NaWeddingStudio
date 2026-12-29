'use client';
import { useRef } from 'react';
import { underBar, useScene } from '@/lib/gsap';
import { prices, vnd } from '@/lib/data';
import Ask from './Ask';
import Pic from './Pic';

/** Studio: ba khung ảnh giữ nguyên tỉ lệ gốc, trôi lệch nhịp nhưng không che nhau. */
export function Studio() {
  const root = useRef<HTMLElement>(null);
  useScene(root, ({ gsap }) => {
    const st = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: .6 };
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: st })
      .fromTo('.c3', { y: 90 }, { y: -70 }, 0)
      .fromTo('.big', { xPercent: 4 }, { xPercent: -4 }, 0);
  });
  return (
    <section className="studio" ref={root}>
      <h2 className="disp big">Trong studio</h2>
      <div className="frames">
        <div className="c1"><figure><Pic id="00" alt="Cô dâu tựa vai chú rể, tay cầm hoa rum" sizes="(max-width:820px) 45vw, 26vw" /></figure>
          <div className="note"><p className="price">từ {vnd(prices[1].price)}</p><p>2 ảnh cổng, 2 concept. Phông trơn và ánh sáng dịu để gương mặt lên trước.</p>
        <p className="gift"><span className="script">Tặng</span> ảnh beauty cho cô dâu thích chụp chân dung.</p><Ask dv="anh-studio">Hẹn chụp studio</Ask></div></div>
        <figure className="c2"><Pic id="03" alt="Cô dâu cầm tulip trắng bên chú rể vest navy" sizes="(max-width:820px) 92vw, 40vw" /></figure>
        <div className="c3"><figure><Pic id="35" alt="Cô dâu chú rể vẫy tay chào" sizes="(max-width:820px) 45vw, 22vw" /></figure><figure className="f4"><Pic id="17" alt="Cô dâu cầm hoa tulip đứng cạnh chú rể vest navy" sizes="(max-width:820px) 45vw, 22vw" /></figure></div>
      </div>
    </section>
  );
}

/** Đà Lạt: ảnh đen trắng, màu lan theo tà voan từ tay chú rể sang cô dâu. */
export function Dalat() {
  const root = useRef<HTMLDivElement>(null);
  useScene(root, ({ gsap }) => {
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: underBar, end: 'bottom bottom', scrub: .5 } })
      .fromTo('.color', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 }, .05)
      .fromTo('.pan', { scale: 1.07 }, { scale: 1, duration: 1.1 }, 0)
      .fromTo('.big', { xPercent: 3 }, { xPercent: 0, duration: 1.1 }, 0)
      .to({}, { duration: .15 });
  });
  return (
    <div className="track t-dalat" ref={root}><section className="dalat">
      <div className="pan"><div className="mono"><Pic id="48" alt="Chú rể nâng tà voan dài của cô dâu trên đồi cỏ Đà Lạt" sizes="(max-width:820px) 200vw, 105vw" /></div><div className="color" aria-hidden="true"><Pic id="48" alt="" sizes="(max-width:820px) 200vw, 105vw" /></div></div>
      <h2 className="disp big foil">Giữa Đà Lạt</h2>
      <div className="note"><p>Đồi cỏ, hồ nước, rừng thông, và gió để tà voan bay thật.</p><p className="price">từ {vnd(prices[2].price)}</p><Ask className="btn inv" dv="anh-da-lat">Hẹn chụp ngoại cảnh</Ask></div>
    </section></div>
  );
}
