'use client';
import { useRef } from 'react';
import { useScene } from '@/lib/gsap';
import { prices, vnd, wear } from '@/lib/data';
import Cut from './Cut';

const pins = [
  { c: 'p1', t: 'Makeup ngay tại nhà', d: 'Na đến nhà cô dâu và không tính thêm phí. Lần makeup này kèm cả phụ kiện.' },
  { c: 'p2', t: 'Hai váy cho một ngày', d: 'Một váy lên sân khấu, một váy đi bàn. Bạn chọn từng chiếc.' },
  { c: 'p3', t: 'Chú rể có đồ sẵn', d: 'Một vest và một áo dài cùng cặp với cô dâu, đều nằm trong gói.' },
  { c: 'p4', t: 'Hai bộ đồ hợp nhau', d: 'Váy và vest thử cùng một chỗ, nhìn cạnh nhau rồi mới chốt.' },
];

/** Lý do chọn Na: mỗi lý do là một sợi chỉ bạc kéo tới đúng món đồ trên người cô dâu chú rể. */
export default function Why() {
  const root = useRef<HTMLElement>(null);
  useScene(root, ({ gsap }) => {
    gsap.fromTo('.big', { xPercent: 3 }, { xPercent: -3, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: .5 } });
    gsap.fromTo('.pins li', { '--in': 0 }, { '--in': 1, duration: 1.1, stagger: .16, ease: 'power2.out', scrollTrigger: { trigger: '.model', start: 'top 55%' } });
  });
  return (
    <section className="why" id="tai-sao" ref={root}>
      <h2 className="disp big foil">Tại sao chọn Na</h2>
      <div className="model"><Cut id={47} alt="Cô dâu ôm hoa hồng, chú rể mặc tuxedo trắng kem" view="(max-width:820px) 88vw, 40vw" />
        <ul className="pins">{pins.map(p => <li key={p.c} className={p.c}><h3>{p.t}</h3><p>{p.d}</p></li>)}</ul></div>
      <dl className="proof wrap">
        <div><dt>{vnd(prices[0].price)}</dt><dd>Giá trọn gói, ghi rõ đủ sáu mục để bạn đối chiếu trước khi hẹn. <a href="#bang-gia">Xem bảng giá</a></dd></div>
        <div><dt>0đ</dt><dd>Phụ phí khi Na đến makeup tại nhà cô dâu. Mẹ cô dâu cũng được tặng makeup.</dd></div>
        <div><dt>2</dt><dd>Chi nhánh có địa chỉ và bản đồ, để bạn ghé xem đồ tận mắt. <a href="#lien-he">Xem đường đi</a></dd></div>
        <div><dt>{wear.length}</dt><dd>Mẫu váy, vest, áo dài và cổ phục có ảnh ngay trên trang này. <a href="#trang-phuc">Xem trang phục</a></dd></div>
      </dl>
    </section>
  );
}
