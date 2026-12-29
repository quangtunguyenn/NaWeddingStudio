'use client';
import { useEffect, useRef, useState } from 'react';
import { useScene } from '@/lib/gsap';
import { shoots } from '@/lib/data';
import Modal from './Modal';
import Pic, { ratio } from './Pic';

const rows = [['48', '49', '25', '47'], ['34', '43', '01', '15'], ['08', '18', '57', '10'], ['29', '17', '11', '32', '53'], ['12', '09', '21', '05', '02', '33']];
const find = (id: string) => { for (let s = 0; s < shoots.length; s++) { const i = shoots[s].imgs.indexOf(id); if (i >= 0) return { s, i }; } return { s: 0, i: 0 }; };

/** Mỗi hàng vừa khít bề ngang nên ảnh nào cũng hiện nguyên khung. Ảnh vào màn hình thì lên màu. */
export default function Wall() {
  const root = useRef<HTMLElement>(null), x0 = useRef(0);
  const [at, setAt] = useState<{ s: number; i: number } | null>(null);
  const set = at ? shoots[at.s] : null;
  const go = (d: number) => setAt(a => (a ? { s: a.s, i: (a.i + d + shoots[a.s].imgs.length) % shoots[a.s].imgs.length } : a));
  // Ảnh lên màu khi vào hai phần ba màn hình, kéo ngược lên thì trở lại đen trắng
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top > 0) e.target.classList.toggle('lit', e.isIntersecting); }), { rootMargin: '0px 0px -34% 0px' });
    root.current!.querySelectorAll('.row button').forEach(b => io.observe(b));
    return () => io.disconnect();
  }, []);
  useScene(root, ({ gsap }) => {
    gsap.utils.toArray<HTMLElement>('.row button').forEach((b, k) => {
      gsap.fromTo(b, { y: 70 + (k % 3) * 60 }, { y: 0, ease: 'none', scrollTrigger: { trigger: b, start: 'top bottom', end: 'top 58%', scrub: .5 } });
    });
  });
  return (
    <section className="wall" id="album" ref={root}>
      <div className="ttl"><h2 className="disp foil">Album</h2><p>Chạm vào một tấm để xem cả bộ ảnh.</p></div>
      {rows.map((r, k) => <div className="row" key={k}>{r.map(id => { const f = find(id); return (
        <button key={id} type="button" style={{ flexGrow: ratio(id), aspectRatio: ratio(id) }} data-wide={ratio(id) > 1 || undefined} onClick={() => setAt(f)} aria-label={`Xem bộ ảnh ${shoots[f.s].name}`}><Pic id={id} alt="" sizes={ratio(id) > 1 ? '(max-width:820px) 100vw, 44vw' : '(max-width:820px) 50vw, 24vw'} /></button>); })}</div>)}
      {at && set && (
        <Modal id="box" label={`Xem ảnh ${set.name}`} onClose={() => setAt(null)} onKeyDown={e => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); }}
          onTouchStart={e => { x0.current = e.touches[0].clientX; }} onTouchEnd={e => { const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); }}>
          <figure><Pic key={set.imgs[at.i]} id={set.imgs[at.i]} eager sizes="100vw" alt={`${set.name}, ảnh ${at.i + 1}`} /></figure>
          <div className="bar"><button type="button" onClick={() => go(-1)}>Trước</button><span aria-live="polite">{set.name}, {at.i + 1} / {set.imgs.length}</span><button type="button" onClick={() => go(1)}>Sau</button></div>
        </Modal>)}
    </section>
  );
}
