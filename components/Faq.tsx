import { prices, shop, vnd } from '@/lib/data';
import Pic from './Pic';

// Câu trả lời chỉ dùng thông tin Na đã công bố. Chính sách cọc, đổi lịch, thời gian trả ảnh: bổ sung khi Na xác nhận.
const qs = [
  { q: `Gói ${vnd(prices[0].price)} gồm những gì?`, a: <ul>{prices[0].list!.map(x => <li key={x}>{x}</li>)}</ul> },
  { q: 'Makeup tại nhà cô dâu có tính thêm phí không?', a: 'Không. Với gói trọn ngày cưới, Na đến makeup tại nhà cô dâu và không tính phí này.' },
  { q: 'Ảnh cổng có nằm trong gói trọn ngày cưới không?', a: `Không, ảnh cổng đặt riêng. Chụp tại studio từ ${vnd(prices[1].price)}, gồm 2 ảnh cổng và 2 concept. Ngoại cảnh Đà Lạt từ ${vnd(prices[2].price)}.` },
  { q: 'Chỉ thuê váy hoặc vest thôi được không?', a: 'Được. Na cho thuê lẻ váy cưới, áo dài, vest, hỷ phục và đồ bê lễ. Giá báo theo ngày và số lượng.' },
  { q: 'Có thể thử đồ ở đâu?', a: <>{shop.places.map(p => <span key={p.name} className="ln">{p.name}: {p.addr}. <a href={p.link} target="_blank" rel="noopener">Chỉ đường</a></span>)}</> },
  { q: 'Điền form xong thì chuyện gì xảy ra?', a: 'Trang soạn sẵn một tin nhắn từ những gì bạn điền. Bạn chép và gửi cho Na qua Zalo hoặc Messenger. Trang không tự gửi hay lưu thông tin của bạn.' },
];

export default function Faq() {
  return (
    <section className="faq" id="hoi-dap"><div className="wrap">
      <div className="l"><h2>Hỏi trước khi đặt</h2><p>Chưa thấy câu của bạn? Gọi <a href={`tel:${shop.tel}`}>{shop.telShow}</a> hoặc <a href={shop.zalo} target="_blank" rel="noopener">nhắn Zalo</a>.</p>
        <figure><Pic id="54" alt="Cô dâu cầm bó hoa khô, chú rể mặc vest đen" sizes="(max-width:1020px) 1px, 28vw" /></figure></div>
      <div className="r">{qs.map((x, i) => <details key={x.q} name="hoi" open={i === 0}><summary>{x.q}</summary><div>{x.a}</div></details>)}</div>
    </div></section>
  );
}
