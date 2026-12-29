'use client';
import { useEffect, useState } from 'react';
import Ask from './Ask';
import Pic from './Pic';

const items = [
  { id: 'makeup', dv: 'makeup', t: 'Makeup tận nơi', pic: '59', pos: '50% 0', cta: 'Đặt lịch makeup', d: 'Cô dâu, mẹ cô dâu, học sinh chụp kỷ yếu, khách dự tiệc và sự kiện. Na đến tận nơi theo giờ bạn hẹn.' },
  { id: 'xe-hoa', dv: 'xe-hoa', t: 'Xe hoa cưới hỏi', pic: '32', pos: '26% 25%', cta: 'Hỏi giá xe hoa', d: 'Cho Na biết ngày đón dâu và quãng đường, Na báo giá và giữ xe cho bạn.' },
  { id: 'khoa-hoc', dv: 'khoa-hoc', t: 'Khóa học makeup', pic: '57', pos: '46% 0', cta: 'Hỏi lịch học và học phí', d: 'Na nhận đào tạo học viên makeup. Nội dung, lịch học và học phí trao đổi trực tiếp theo nhu cầu từng người.' },
];

/** Ba tấm ảnh dọc, tấm đang xem mở rộng và lên màu. */
export default function Services() {
  const [on, set] = useState(0);
  useEffect(() => {
    const pick = (e: MouseEvent) => { const a = (e.target as Element).closest('a[href="#khoa-hoc"],a[href="#dich-vu"]'); if (a) set(a.getAttribute('href') === '#khoa-hoc' ? 2 : 0); };
    document.addEventListener('click', pick);
    return () => document.removeEventListener('click', pick);
  }, []);
  return (
    <section className="serv" id="dich-vu" aria-label="Dịch vụ khác">{items.map((x, i) => (
      <article key={x.id} id={x.id} className={i === on ? 'on' : ''} onPointerEnter={e => { if (e.pointerType === 'mouse') set(i); }} onFocus={() => set(i)} onClick={() => set(i)}>
        <Pic id={x.pic} alt="" pos={x.pos} sizes="(max-width:820px) 100vw, 60vw" />
        <div className="cap"><h2>{x.t}</h2><div className="more"><p>{x.d}</p><Ask className="btn inv" dv={x.dv}>{x.cta}</Ask></div></div>
      </article>))}</section>
  );
}
