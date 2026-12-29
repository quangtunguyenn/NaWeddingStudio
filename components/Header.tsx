'use client';
import { useEffect, useRef, useState } from 'react';
import { nav } from '@/lib/data';

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [hide, setHide] = useState(false);
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState('');
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      setSolid(y > 40);
      if (Math.abs(y - last) > 6) { setHide(y > last && y > 500); last = y; }
    };
    on();
    addEventListener('scroll', on, { passive: true });
    // Mục đang xem trên menu
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setAt(e.target.id); else setAt(a => (a === e.target.id ? '' : a)); }), { rootMargin: '-45% 0px -54% 0px' });
    nav.forEach(([h]) => { const s = document.querySelector(h); if (s) io.observe(s); });
    // Mọi liên kết #phần cuộn mượt tới nơi
    const go = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const to = document.getElementById(a.hash.slice(1));
      if (!to) return;
      e.preventDefault();
      history.pushState(null, '', a.hash);
      requestAnimationFrame(() => { to.scrollIntoView({ behavior: 'smooth' }); to.setAttribute('tabindex', '-1'); to.focus({ preventScroll: true }); });
    };
    document.addEventListener('click', go);
    return () => { removeEventListener('scroll', on); io.disconnect(); document.removeEventListener('click', go); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu', open);
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); burger.current?.focus(); } };
    const mq = matchMedia('(min-width:1021px)');
    const shut = () => setOpen(false);
    addEventListener('keydown', key); mq.addEventListener('change', shut);
    return () => { removeEventListener('keydown', key); mq.removeEventListener('change', shut); document.documentElement.classList.remove('menu'); };
  }, [open]);

  const link = ([href, label]: [string, string]) => <a key={href} href={href} aria-current={'#' + at === href ? 'true' : undefined}>{label}</a>;
  return (
    <header className={['head', solid && 'solid', hide && !open && 'hide'].filter(Boolean).join(' ')} onFocus={e => { if (e.target.matches(':focus-visible')) setHide(false); }}>
      <a className="brand" href="#dau-trang" aria-label="Na Wedding, về đầu trang" onClick={() => setOpen(false)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/bieu-tuong-bac.webp" width={216} height={210} alt="" /></a>
      <button ref={burger} className="burger" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Đóng' : 'Menu'}</button>
      <nav className="nav" id="nav" aria-label="Chính" onClick={() => setOpen(false)}>
        <div>{nav.slice(0, 3).map(link)}</div><div>{nav.slice(3).map(link)}<a className="btn" href="#dat-lich">Đặt lịch</a></div>
      </nav>
    </header>
  );
}
