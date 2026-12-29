'use client';
import { useRef, useState } from 'react';
import type { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScene } from '@/lib/gsap';
import { prices, vnd } from '@/lib/data';
import Ask from './Ask';
import Cut from './Cut';
import Pic from './Pic';

const looks = [
  { w: 'Makeup', t: '1 lần makeup cô dâu', d: 'Kèm phụ kiện. Na đến nhà cô dâu, không tính thêm phí.', id: 25, h: 92 },
  { w: 'Sân khấu', t: '1 váy sân khấu', d: 'Chiếc váy lộng lẫy nhất, dành cho lễ thành hôn.', id: 44, h: 84 },
  { w: 'Đi bàn', t: '1 váy đi bàn', d: 'Chiếc váy thứ hai để cô dâu đi chào khách.', id: 49, h: 82 },
  { w: 'Chú rể', t: '1 vest chú rể', d: 'Chọn màu cho hợp với váy của cô dâu.', id: 15, h: 80 },
  { w: 'Áo dài', t: '1 cặp áo dài dâu rể', d: 'Cho lễ gia tiên hoặc đám hỏi.', id: 28, h: 84 },
  { w: 'Mẹ dâu', t: 'Tặng makeup mẹ dâu', d: 'Mẹ cũng được chuẩn bị chỉn chu trong ngày của con.', id: 0, h: 0 },
];

/** Sàn diễn: cuộn tới đâu, nhân vật bước ra với món đồ tới đó. */
export default function Runway() {
  const root = useRef<HTMLDivElement>(null), st = useRef<ScrollTrigger | null>(null);
  const [at, setAt] = useState(0);
  useScene(root, ({ ScrollTrigger }) => {
    st.current = ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom bottom', onUpdate: s => setAt(Math.min(looks.length - 1, Math.floor(s.progress * looks.length))) });
  });
  const jump = (i: number) => { const s = st.current; if (s) scrollTo({ top: s.start + (s.end - s.start) * ((i + .5) / looks.length), behavior: 'smooth' }); };
  return (
    <div className="track t-run" ref={root}><section className="run" aria-label="Trọn gói ngày cưới gồm những gì">
      <div className="words" aria-hidden="true">{looks.map((x, i) => <span key={x.w} className={`disp foil ${i === at ? 'on' : i < at ? 'gone' : ''}`}>{x.w}</span>)}</div>
      <div className="figs">{looks.map((x, i) => { const c = i === at ? 'on' : i < at ? 'gone' : ''; return x.id ? <Cut key={x.id} id={x.id} alt="" className={c} style={{ height: `${x.h}%` }} /> : <Pic key="me" id="08" alt="" className={`family ${c}`} sizes="(max-width:820px) 105vw, 60vw" />; })}</div>
      <h2>Trọn gói ngày cưới</h2>
      <ol>{looks.map((x, i) => <li key={x.t} className={i === at ? 'on' : ''}><button type="button" onClick={() => jump(i)}>{x.t}</button><p>{x.d}</p></li>)}</ol>
      <div className="pay"><p className="price foil">{vnd(prices[0].price)}</p><p>Đủ cả sáu mục, một mức giá.</p><Ask className="btn inv" dv="tron-goi">Giữ ngày cưới của bạn</Ask></div>
    </section></div>
  );
}
