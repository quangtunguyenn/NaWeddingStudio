import About from '@/components/About';
import BookingForm from '@/components/BookingForm';
import Cut from '@/components/Cut';
import Faq from '@/components/Faq';
import Hero from '@/components/Hero';
import PriceCard from '@/components/PriceCard';
import Process from '@/components/Process';
import Red from '@/components/Red';
import Runway from '@/components/Runway';
import Services from '@/components/Services';
import Showroom from '@/components/Showroom';
import Wall from '@/components/Wall';
import Warm from '@/components/Warm';
import Why from '@/components/Why';
import { shop } from '@/lib/data';
import { Dalat, Studio } from '@/components/Worlds';

export default function Home() {
  return (<>
    <Warm />
    <Hero />
    <About />
    <Studio />
    <Dalat />
    <Runway />
    <PriceCard />
    <Why />
    <Showroom />
    <Red />
    <Wall />
    <Services />
    <Process />
    <Faq />
    <section className="book" id="dat-lich">
      <div className="wrap in"><div className="side"><h2 className="disp">Giữ ngày <span className="script">của bạn</span></h2>
        <div className="now"><p>Muốn nói chuyện ngay?</p><a className="tel" href={`tel:${shop.tel}`}>{shop.telShow}</a><ul>{shop.places.map(p => <li key={p.name}>{p.addr}</li>)}</ul></div><Cut id={14} alt="Cô dâu váy satin trễ vai, voan dài viền ren" view="(max-width:1020px) 88vw, 46vw" /></div>
        <div className="paper"><p>Điền vài dòng, bạn sẽ có sẵn một tin nhắn đầy đủ để gửi cho Na qua Zalo.</p><BookingForm /></div></div></section>
  </>);
}
