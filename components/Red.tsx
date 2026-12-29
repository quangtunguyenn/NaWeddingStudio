'use client';
import { useRef } from 'react';
import { useScene } from '@/lib/gsap';
import Ask from './Ask';
import Cut from './Cut';

export default function Red() {
  const root = useRef<HTMLElement>(null);
  useScene(root, ({ gsap }) => {
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: .5 } })
      .fromTo('.script', { xPercent: -7 }, { xPercent: 6 }, 0).fromTo('.pair', { xPercent: 10, rotate: 2 }, { xPercent: -8, rotate: -1 }, 0);
  });
  return (
    <section className="red" ref={root}>
      <h2 className="script">Hỷ <span>phục</span></h2>
      <div className="pair"><Cut id={6} alt="Cô dâu áo đỏ, chú rể áo xanh, đội khăn vấn, sải bước cùng nhau" view="(max-width:820px) 98vw, 55vw" /></div>
      <div className="note"><p>Cổ phục, áo dài đám hỏi, và đồ bê lễ cho cả đội hai họ đều có sẵn để thuê.</p><Ask className="btn inv" dv="be-le">Hỏi thuê đồ bê lễ</Ask></div>
    </section>
  );
}
