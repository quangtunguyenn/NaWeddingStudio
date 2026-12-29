'use client';
import { useEffect, useRef } from 'react';
import { useScene } from '@/lib/gsap';
import { prices, shop, vnd } from '@/lib/data';
import Ask from './Ask';
import Pic from './Pic';

const steps = [
  { t: 'Nhắn Na ngày cưới của bạn', d: <>Điền form ở cuối trang, hoặc nhắn Zalo <a href={shop.zalo} target="_blank" rel="noopener">{shop.telShow}</a>. Chưa chốt ngày vẫn hỏi được.</>,
    art: <div className="chat" aria-hidden="true"><p>Chào Na Wedding, mình muốn đặt lịch tư vấn.</p><p>Ngày cưới: Chưa chốt<br />Chi nhánh: Đức Trọng<br />Quan tâm: Trọn gói ngày cưới</p><small>Tin nhắn mẫu do form soạn sẵn</small></div> },
  { t: 'Nghe tư vấn, nhận báo giá', d: 'Na báo giá theo ngày cưới và những mục bạn chọn. Gói trọn ngày ghi rõ sáu mục, bạn đối chiếu từng dòng.',
    art: <div className="slip" aria-hidden="true"><b>Trọn gói ngày cưới</b><ul>{prices[0].list!.map(x => <li key={x}>{x}</li>)}</ul><span>{vnd(prices[0].price)}</span></div> },
  { t: 'Đến chi nhánh thử đồ', d: 'Ghé Đức Trọng hoặc Đơn Dương để thử váy, vest và áo dài. Mẫu nào thích trên trang này, bạn tích chọn trước để Na biết.',
    art: <figure><Pic id="22" alt="Cô dâu xoay người trước gương trong tà áo dài voan đỏ" sizes="(max-width:820px) 70vw, 30vw" /></figure> },
  { t: 'Chụp ảnh cổng', d: <>Phần này đặt thêm nếu bạn cần: trong studio từ {vnd(prices[1].price)}, ngoại cảnh Đà Lạt từ {vnd(prices[2].price)}.</>,
    art: <figure className="wide"><Pic id="01" alt="Cô dâu chú rể dạo bước bên hồ, dưới tán cây lớn" sizes="(max-width:820px) 85vw, 44vw" /></figure> },
  { t: 'Ngày cưới, Na đến tận nhà', d: 'Cô dâu và mẹ được makeup tại nhà. Váy, vest và áo dài đã chọn sẵn từ buổi thử.',
    art: <figure><Pic id="38" alt="Cô dâu mặc áo dài đỏ bên bàn tiệc trong lễ vu quy" sizes="(max-width:820px) 75vw, 32vw" /></figure> },
];

/** Quy trình: sợi tơ hồng tự vẽ theo tay cuộn, buộc từng bước lại và thắt nơ ở ngày cưới. */
export default function Process() {
  const root = useRef<HTMLElement>(null), way = useRef<HTMLDivElement>(null), line = useRef<SVGPathElement>(null);
  const m = useRef({ len: 0, p: 1, ys: [] as number[] });
  const paint = () => {
    const { len, p, ys } = m.current, el = line.current;
    if (!el || !len) return;
    el.style.strokeDasharray = `${len}`; el.style.strokeDashoffset = `${len * (1 - p)}`;
    const y = p >= 1 ? Infinity : el.getPointAtLength(len * p).y;
    way.current!.querySelectorAll('.knot').forEach((k, i) => k.classList.toggle('tied', ys[i] <= y + 4));
  };
  useEffect(() => {
    const box = way.current!;
    const lay = () => {
      const o = box.getBoundingClientRect(), narrow = o.width <= 820;
      const pts = [...box.querySelectorAll('.knot')].map(k => { const r = k.getBoundingClientRect(); return [r.left - o.left + r.width / 2, r.top - o.top + r.height / 2]; });
      let d = `M${narrow ? pts[0][0] : o.width / 2} 0`, [x0, y0] = [narrow ? pts[0][0] : o.width / 2, 0];
      pts.forEach(([x, y], i) => {
        const h = y - y0, sway = narrow ? (i % 2 ? 9 : -9) : 0;
        d += `C${x0 + sway} ${y0 + h * .55} ${x - sway} ${y - h * .5} ${x} ${y}`; x0 = x; y0 = y;
      });
      // sợi chỉ chạy tới nút đặt lịch rồi thắt nơ ngay phía trên
      const g = box.querySelector('.go .btn')!.getBoundingClientRect(), k = narrow ? .7 : 1, cx = g.left - o.left + g.width / 2, cy = g.top - o.top - 50 * k;
      const c = (...n: number[]) => n.map(v => v * k).join(' ');
      d += `C${x0} ${y0 + (cy - y0) * .6} ${cx} ${cy - (cy - y0) * .4} ${cx} ${cy}`
        + `c${c(-26, -50, -104, -44, -96, -4)}c${c(6, 34, 66, 30, 96, 4)}c${c(26, -50, 104, -44, 96, -4)}c${c(-6, 34, -66, 30, -96, 4)}c${c(-10, 20, -34, 24, -46, 48)}M${cx} ${cy}c${c(10, 20, 34, 24, 46, 48)}`;
      line.current!.setAttribute('d', d);
      m.current.len = line.current!.getTotalLength(); m.current.ys = pts.map(p => p[1]);
      paint();
    };
    const ro = new ResizeObserver(lay); ro.observe(box);
    return () => ro.disconnect();
  }, []);
  useScene(root, ({ gsap }) => {
    gsap.fromTo(m.current, { p: 0 }, { p: 1, ease: 'none', onUpdate: paint, scrollTrigger: { trigger: way.current, start: 'top 62%', end: 'bottom 88%', scrub: .4 } });
    paint();
  });
  return (
    <section className="proc" id="quy-trinh" ref={root}><div className="wrap">
      <header><h2 className="disp big">Quy trình</h2><p className="lead">Năm bước, từ tin nhắn đầu tiên đến sáng ngày cưới.</p></header>
      <div className="way" ref={way}><svg aria-hidden="true"><path ref={line} /></svg>
        <ol>{steps.map((s, i) => (
          <li key={s.t} className="st"><div className="art">{s.art}</div>
            <div className="t"><span className="knot" aria-hidden="true" /><span className="no" aria-hidden="true">{i + 1}</span><h3>{s.t}</h3><p>{s.d}</p></div></li>))}</ol>
        <div className="go"><Ask>Nhắn Na ngày cưới</Ask></div></div>
    </div></section>
  );
}
