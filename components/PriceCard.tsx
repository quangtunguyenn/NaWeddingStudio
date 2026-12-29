'use client';
import { useRef } from 'react';
import { useScene } from '@/lib/gsap';
import { prices, quotes, vnd } from '@/lib/data';
import { services } from '@/lib/picks';

/** Bảng giá in như thiệp cưới đặt trên lụa, cuống bên phải là gói khách tự ghép. */
export default function PriceCard() {
  const root = useRef<HTMLElement>(null);
  const on = services.use(), flip = services.toggle;
  const picked = [...prices, ...quotes].filter(p => on.includes(p.id));
  useScene(root, ({ gsap }) => {
    gsap.from('.card', { rotate: -5, y: 170, ease: 'power2.out', scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 12%', scrub: .6 } });
    gsap.from('.stub', { rotate: 5, y: 260, ease: 'power2.out', scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'top 8%', scrub: .6 } });
  });
  return (
    <section className="gia" id="bang-gia" ref={root}><div className="wrap table">
      <div className="card"><div className="edge">
        <h2><span className="script">Bảng giá</span></h2>
        {prices.map(p => (
          <label className="opt" key={p.id}><input className="box" type="checkbox" checked={on.includes(p.id)} onChange={() => flip(p.id)} />
            <span className="n">{p.name}<small>{p.list ? `Đủ sáu mục ở trên. ${p.text}` : p.text}</small></span><span className="v">{p.note && <small>{p.note}</small>}{vnd(p.price)}</span></label>))}
        <p className="sub">Báo giá riêng theo ngày và số lượng</p>
        <div className="qs">{quotes.map(p => <label className="q" key={p.id}><input className="box" type="checkbox" checked={on.includes(p.id)} onChange={() => flip(p.id)} /><span>{p.name}</span></label>)}</div>
      </div></div>
      <aside className="stub" aria-live="polite"><h3>Gói của bạn</h3>
        <ul>{picked.length ? picked.map(p => <li key={p.id}><span>{p.name}</span><span>{p.price ? vnd(p.price) : 'Báo giá riêng'}</span></li>) : <li><span>Chưa chọn mục nào</span></li>}</ul>
        <p className="price">{vnd(picked.reduce((s, p) => s + (p.price ?? 0), 0))}</p>
        <p className="tiny">Tạm tính theo giá khởi điểm, chưa gồm mục báo giá riêng.</p>
        <a className="btn" href="#dat-lich">Gửi gói này cho Na</a></aside>
    </div></section>
  );
}
