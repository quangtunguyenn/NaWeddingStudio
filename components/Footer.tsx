import { nav, shop } from '@/lib/data';

export default function Footer() {
  const ext = { target: '_blank', rel: 'noopener' };
  return (
    <footer className="foot" id="lien-he"><div className="wrap">
      <div className="lead"><div>{/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="logo" src="/img/logo-sang.webp" width={660} height={702} alt="Na Wedding, makeup, bridal, photo" loading="lazy" /></div>
        <div><h2>Gọi hoặc nhắn Zalo cho Na</h2><a className="num disp foil" href={`tel:${shop.tel}`}>{shop.telShow}</a>
          <div className="acts"><a className="btn inv" href={shop.zalo} {...ext}>Nhắn Zalo</a><a className="link" href={shop.messenger} {...ext}>Messenger</a><a className="link" href={shop.facebook} {...ext}>Facebook</a></div></div></div>
      <div className="places">{shop.places.map(p => (
        <section key={p.name}><h3>{p.name}</h3><p>{p.addr}</p><a className="link" href={p.link} {...ext}>Chỉ đường trên Google Maps</a>
          <iframe src={p.embed} loading="lazy" title={`Bản đồ ${p.name}`} referrerPolicy="no-referrer-when-downgrade" /></section>))}</div>
      <div className="end"><span>Na Wedding, chụp ảnh cưới Đức Trọng, Lâm Đồng</span><nav aria-label="Cuối trang">{nav.slice(0, -1).map(([h, l]) => <a key={h} href={h}>{l}</a>)}</nav></div>
    </div></footer>
  );
}
