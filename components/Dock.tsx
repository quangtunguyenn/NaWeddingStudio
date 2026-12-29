import { shop } from '@/lib/data';
import { Facebook, Messenger, Phone, Zalo } from './Icons';

export default function Dock() {
  const ext = { target: '_blank', rel: 'noopener' };
  return (
    <aside className="dock" aria-label="Liên hệ nhanh">
      <a className="tel" href={`tel:${shop.tel}`} aria-label={`Gọi ${shop.telShow}`}><Phone /></a>
      <a href={shop.zalo} {...ext} aria-label="Nhắn Zalo"><Zalo /></a>
      <a href={shop.messenger} {...ext} aria-label="Nhắn Messenger"><Messenger /></a>
      <a href={shop.facebook} {...ext} aria-label="Facebook Na Wedding"><Facebook /></a>
    </aside>
  );
}
