'use client';
import { useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { cats, wear, type Wear } from '@/lib/data';
import { outfits } from '@/lib/picks';
import Ask from './Ask';
import Cut from './Cut';
import Modal from './Modal';
import Pic, { ratio } from './Pic';

// Món nào có nhân vật tách nền thì đứng thẳng trên sân khấu, món còn lại dùng ảnh gốc nguyên khung
const fig: Record<string, [number, number]> = {
  'vay-tre-vai': [30, 96], 'vay-hoa-bac': [53, 100], 'vay-hoa-noi': [18, 98], 'vay-vai-ren': [49, 94], 'ao-dai-gam-do': [59, 94],
  'cap-ao-dai-trang': [28, 92], 'vest-trang-kem': [47, 96], 'vest-trang-ve-den': [41, 92], 'vest-den-hai-hang': [29, 96], 'co-phuc-doi': [5, 92],
};
const word: Record<string, string> = { vay: 'Váy cưới', aodai: 'Áo dài', vest: 'Vest', hy: 'Hỷ phục' };

export default function Showroom() {
  const [cat, setCat] = useState('');
  const [i, setI] = useState(0);
  const [open, setOpen] = useState<Wear | null>(null);
  const list = outfits.use();
  const items = useMemo(() => wear.filter(w => !cat || w.cat === cat), [cat]);
  const n = items.length, cur = items[i];
  const go = (d: number) => setI(k => (k + d + n) % n);
  const x0 = useRef<number | null>(null);
  const label = (id: string) => (list.includes(id) ? 'Đã chọn để thử' : 'Chọn để thử');
  const up = (e: PointerEvent) => { if (x0.current === null) return; const d = e.clientX - x0.current; x0.current = null; if (Math.abs(d) > 45) go(d < 0 ? 1 : -1); };
  return (
    <section className="show" id="trang-phuc">
      <div className="behind" aria-hidden="true">{cats.map(([k]) => <span key={k} className={`disp${cur.cat === k ? ' on' : ''}`}>{word[k]}</span>)}</div>
      <header><h2>Kho trang phục</h2>
        <div className="filter" role="group" aria-label="Lọc trang phục">{[['', 'Tất cả'], ...cats].map(([v, l]) => <button key={v} type="button" aria-pressed={cat === v} onClick={() => { setCat(v); setI(0); }}>{l}</button>)}</div></header>
      <div className="stage" onPointerDown={e => { x0.current = e.clientX; }} onPointerUp={up} onPointerCancel={() => { x0.current = null; }}>
        {items.map((w, k) => {
          let d = k - i; if (n > 3) { if (d > n / 2) d -= n; if (d < -n / 2) d += n; }
          if (Math.abs(d) > 2) return null; // hai món ngoài cùng nạp sẵn, chưa hiện
          const f = fig[w.id];
          return <button key={w.id} type="button" tabIndex={d ? -1 : 0} className={`look${d ? '' : ' on'}`} style={{ '--d': d, '--a': Math.abs(d) } as CSSProperties} aria-label={d ? undefined : `Xem kỹ ${w.name}`} aria-hidden={d ? true : undefined}
            onClick={() => (d ? go(d) : setOpen(w))}>{f ? <Cut id={f[0]} alt="" style={{ height: `${f[1]}%` }} /> : <span className="soft" style={{ aspectRatio: ratio(w.imgs[0]) }}><Pic id={w.imgs[0]} alt="" sizes="(max-width:820px) 80vw, 40vw" /></span>}</button>;
        })}
      </div>
      <div className="info" aria-live="polite"><h3 key={cur.id}>{cur.name}</h3><p>{cur.desc}</p>
        <div className="acts"><button className="btn" type="button" aria-pressed={list.includes(cur.id)} onClick={() => outfits.toggle(cur.id)}>{label(cur.id)}</button><button className="link" type="button" onClick={() => setOpen(cur)}>Xem ảnh lớn</button></div></div>
      <div className="step"><button type="button" onClick={() => go(-1)}>Trước</button><span>{i + 1} / {n}</span><button type="button" onClick={() => go(1)}>Sau</button>
        {list.length > 0 && <Ask className="link" dv="thue-do">Hẹn thử {list.length} món</Ask>}</div>
      {open && (
        <Modal id="piece" label={open.name} onClose={() => setOpen(null)}><div className="piece">
          <div className="pics" tabIndex={0}>{open.imgs.map((id, k) => <Pic key={id} id={id} eager={!k} sizes="100vw" alt={`${open.name}, ảnh ${k + 1}`} />)}</div>
          <div className="inf"><h2>{open.name}</h2><p>{open.desc}</p>
            <div className="acts"><button className="btn" type="button" aria-pressed={list.includes(open.id)} onClick={() => outfits.toggle(open.id)}>{label(open.id)}</button><Ask className="link" dv="thue-do" onClick={() => setOpen(null)}>Hẹn ngày thử</Ask></div></div>
        </div></Modal>)}
    </section>
  );
}
