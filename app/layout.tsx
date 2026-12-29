import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './fonts.css';
import './globals.css';
import Dock from '@/components/Dock';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { shop } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Na Wedding | Trọn gói cưới hỏi và chụp ảnh cưới Đức Trọng, Lâm Đồng',
  description: 'Makeup, váy cưới, vest, áo dài và ảnh cổng tại studio hoặc ngoại cảnh Đà Lạt. Trọn gói ngày cưới 5.200.000đ. Hai chi nhánh Đức Trọng và Đơn Dương.',
  openGraph: { type: 'website', locale: 'vi_VN', siteName: 'Na Wedding' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#d9dde1' };

const ld = JSON.stringify({
  '@context': 'https://schema.org', '@type': 'LocalBusiness', name: 'Na Wedding', telephone: '+84972921904', sameAs: [shop.facebook],
  address: shop.places.map(p => ({ '@type': 'PostalAddress', streetAddress: p.addr, addressRegion: 'Lâm Đồng', addressCountry: 'VN' })),
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi"><head>
      <link rel="preload" as="font" type="font/woff2" href="/fonts/noto-display-viet.woff2" crossOrigin="anonymous" />
      <link rel="preload" as="font" type="font/woff2" href="/fonts/noto-display-latin.woff2" crossOrigin="anonymous" />
    </head><body>
      <a className="skip" href="#chinh">Đến nội dung chính</a>
      <Header /><main id="chinh">{children}</main><Footer /><Dock />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
    </body></html>
  );
}
