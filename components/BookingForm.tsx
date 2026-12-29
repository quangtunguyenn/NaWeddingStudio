'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { prices, quotes, shop, wear } from '@/lib/data';
import { outfits, services } from '@/lib/picks';
import { src } from './Pic';

const all = [...prices, ...quotes];
type Err = { ten?: string; sdt?: string; 'dong-y'?: string };

export default function BookingForm() {
  const list = outfits.use(), toggle = outfits.toggle;
  const chosen = wear.filter(w => list.includes(w.id));
  const dv = services.use();
  const [today, setToday] = useState<string>();
  const [err, setErr] = useState<Err>({});
  const [text, setText] = useState('');
  const [copied, setCopied] = useState('Chép nội dung');
  const form = useRef<HTMLFormElement>(null), pre = useRef<HTMLPreElement>(null), done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const n = new Date();
    setToday(`${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`);
  }, []);
  useEffect(() => { if (text) { done.current?.focus({ preventScroll: true }); done.current?.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }, [text]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const f = new FormData(form.current!), v = (k: string) => String(f.get(k) ?? '').trim();
    const er: Err = {};
    if (!v('ten')) er.ten = 'Bạn cho Na xin tên nhé.';
    if (!/^(0|\+?84)\d{9}$/.test(v('sdt').replace(/[\s.-]/g, ''))) er.sdt = 'Số điện thoại gồm 10 số, ví dụ 0912 345 678.';
    if (!f.get('dong-y')) er['dong-y'] = 'Bạn cần đồng ý trước khi tiếp tục.';
    setErr(er);
    const bad = Object.keys(er)[0];
    if (bad) { document.getElementById(bad)?.focus(); return; }
    const rows = [['Họ tên', v('ten')], ['Điện thoại', v('sdt')], ['Ngày cưới', v('ngay') ? v('ngay').split('-').reverse().join('/') : 'Chưa chốt'], ['Chi nhánh', v('cn')],
      ['Quan tâm', all.filter(a => dv.includes(a.id)).map(a => a.name).join('; ')], ['Trang phục muốn thử', chosen.map(w => w.name).join('; ')], ['Ghi chú', v('ghi')]];
    setCopied('Chép nội dung');
    setText('Chào Na Wedding, mình muốn đặt lịch tư vấn.\n' + rows.filter(r => r[1]).map(r => r.join(': ')).join('\n'));
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied('Đã chép nội dung'); } catch {
      const r = document.createRange(); r.selectNodeContents(pre.current!); const s = getSelection(); s?.removeAllRanges(); s?.addRange(r);
      setCopied('Đã bôi đen, bạn bấm chép');
    }
  };
  const field = (k: 'ten' | 'sdt') => ({ id: k, name: k, 'aria-describedby': `e-${k}`, 'aria-invalid': !!err[k], onChange: () => { if (err[k]) setErr({ ...err, [k]: undefined }); } });

  return (<>
    <form ref={form} id="form-dat-lich" noValidate onSubmit={submit} hidden={!!text}>
      <div className="fld"><label htmlFor="ten">Họ tên</label><input {...field('ten')} autoComplete="name" /><p className="err" id="e-ten" role="alert">{err.ten}</p></div>
      <div className="fld"><label htmlFor="sdt">Số điện thoại hoặc Zalo</label><input {...field('sdt')} type="tel" inputMode="tel" autoComplete="tel" /><p className="err" id="e-sdt" role="alert">{err.sdt}</p></div>
      <div className="fld"><label htmlFor="ngay">Ngày cưới dự kiến (nếu có)</label><input id="ngay" name="ngay" type="date" min={today} /></div>
      <div className="fld"><label htmlFor="cn">Chi nhánh thuận tiện</label><select id="cn" name="cn"><option>Đức Trọng (678 Quốc Lộ 20)</option><option>Đơn Dương (274 Đường 2/4)</option></select></div>
      <fieldset className="full"><legend>Bạn quan tâm đến</legend><div className="chips">{all.map(p => (
        <label key={p.id}><input type="checkbox" checked={dv.includes(p.id)} onChange={() => services.toggle(p.id)} /><span>{p.name}</span></label>))}</div></fieldset>
      {chosen.length > 0 && <div className="full"><p style={{ fontWeight: 500, marginBottom: 12 }}>Trang phục bạn muốn thử</p><ul className="picked">{chosen.map(w => (
        // eslint-disable-next-line @next/next/no-img-element
        <li key={w.id}><img src={src(w.imgs[0], 480)} alt="" />{w.name}<br /><button type="button" aria-label={`Bỏ ${w.name}`} onClick={() => toggle(w.id)}>Bỏ</button></li>))}</ul></div>}
      <div className="fld full"><label htmlFor="ghi">Ghi chú</label><textarea id="ghi" name="ghi" placeholder="Ví dụ: muốn chụp ngoại cảnh vào buổi chiều" /></div>
      <div className="full agree">
        <input className="box" type="checkbox" id="dong-y" name="dong-y" aria-describedby="e-dong-y" onChange={() => { if (err['dong-y']) setErr({ ...err, 'dong-y': undefined }); }} />
        <label htmlFor="dong-y">Tôi đã đọc và đồng ý với điều khoản và chính sách riêng tư</label>
        {/* Chỉ mang tính tượng trưng theo yêu cầu: bấm vào không có gì xảy ra */}
        <button className="terms" type="button">Điều khoản và chính sách riêng tư</button>
        <p className="err" id="e-dong-y" role="alert">{err['dong-y']}</p></div>
      <div className="full"><button className="btn" type="submit">Soạn yêu cầu</button></div>
    </form>
    {text && <div className="done" ref={done} tabIndex={-1}><h3>Yêu cầu của bạn đã sẵn sàng</h3>
      <p style={{ marginTop: 12 }}>Chép nội dung bên dưới rồi gửi cho Na qua Zalo hoặc Messenger.</p><pre ref={pre}>{text}</pre>
      <div className="acts"><button className="btn" type="button" onClick={copy}>{copied}</button><a className="link" href={shop.zalo} target="_blank" rel="noopener">Mở Zalo</a><a className="link" href={shop.messenger} target="_blank" rel="noopener">Mở Messenger</a><button className="link" type="button" onClick={() => setText('')}>Sửa lại</button></div></div>}
  </>);
}
