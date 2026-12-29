'use client';
import { useRef } from 'react';
import { useScene } from '@/lib/gsap';
import { shop } from '@/lib/data';
import Pic from './Pic';

// Trích nguyên văn bài đăng giới thiệu trên Facebook của Na Wedding
const words = 'Na Wedding luôn mong muốn mang đến cho cô dâu chú rể một ngày cưới thật trọn vẹn, xinh đẹp và đáng nhớ.'.replace('trọn vẹn', 'trọn\u00a0vẹn').split(' ');

/** Giới thiệu: ảnh phòng thử đồ xen với lời của Na, bên dưới là hai địa chỉ như hai tấm biển cửa. */
export default function About() {
  const root = useRef<HTMLElement>(null);
  useScene(root, ({ gsap }) => {
    const move = (el: string, from: number, to: number) => gsap.fromTo(el, { y: from }, { y: to, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: .5 } });
    move('.a2', 60, -40); move('.a3', 60, -30);
    gsap.fromTo('.say-na span', { opacity: .16 }, { opacity: 1, stagger: .5, ease: 'none', scrollTrigger: { trigger: '.say-na', start: 'top 82%', end: 'bottom 52%', scrub: .4 } });
  });
  return (
    <section className="about" id="ve-chung-toi" ref={root}><div className="wrap">
      <div className="mix">
        <h2 className="disp big">Về chúng tôi</h2>
        <figure className="a1"><Pic id="26" alt="Thử áo dài voan đỏ trong phòng đồ" sizes="(max-width:820px) 60vw, 34vw" /></figure>
        <div className="txt">
          <p className="lead">Na Wedding là tiệm cưới ở Lâm Đồng, có hai chi nhánh tại Đức Trọng và Đơn Dương.</p>
          <p>Cô dâu đến makeup, chọn váy và áo dài. Chú rể thử vest. Hai bạn chụp ảnh cổng trong studio, hoặc lên đồi cỏ và hồ nước Đà Lạt. Vì tất cả nằm cùng một tiệm, đồ của hai người được chọn cạnh nhau, cho hợp nhau.</p>
          <p>Na còn cho thuê đồ bê lễ, xe hoa, nhận makeup kỷ yếu, sự kiện và dạy makeup.</p>
          <a className="link" href="#quy-trinh">Xem Na làm việc thế nào</a>
        </div>
        <figure className="a2"><Pic id="42" alt="Cô dâu mặc áo dài đỏ đứng cạnh mẫu áo trên ma nơ canh" sizes="(max-width:820px) 40vw, 24vw" /></figure>
        <figure className="a3"><Pic id="28" alt="Cô dâu chú rể trong áo dài trắng, cô dâu ôm hoa rum" sizes="(max-width:820px) 55vw, 20vw" /></figure>
        <blockquote className="say-na"><p>{words.map((w, i) => <span key={i} className={w.startsWith('trọn') ? 'script' : undefined}>{w} </span>)}</p>
        <footer>Na Wedding viết trên <a href={shop.facebook} target="_blank" rel="noopener">trang Facebook của tiệm</a></footer></blockquote>
      </div>
      <div className="doors">{shop.places.map(p => (
        <a key={p.name} href={p.link} target="_blank" rel="noopener"><span className="nm">{p.name}</span><span>{p.addr}</span><b>Chỉ đường</b></a>))}
        <a href={`tel:${shop.tel}`}><span className="nm">{shop.telShow}</span><span>Một số điện thoại cho cả hai chi nhánh, có Zalo</span><b>Gọi cho Na</b></a></div>
    </div></section>
  );
}
