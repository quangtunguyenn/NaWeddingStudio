import type { CSSProperties } from 'react';
import ratios from '@/lib/ratios.json';

const R = ratios as Record<string, number>;
export const ratio = (id: string) => R[id];
export const src = (id: string, w: 480 | 960 | 1920 = 960) => `/img/na-${id}-${w}.webp`;
const avif = (id: string) => (R[id] > 1 ? [480, 960, 1440, 1920] : [480, 720, 960, 1366]).map(w => `/img/na-${id}-${w}.avif ${w}w`).join(', ');

/** Ảnh nén sẵn AVIF nhiều cỡ, máy cũ dùng WebP, nên không tốn hạn mức tối ưu ảnh của Vercel. */
export default function Pic({ id, alt, sizes = '100vw', eager, pos, className }: { id: string; alt: string; sizes?: string; eager?: boolean; pos?: string; className?: string }) {
  const r = R[id];
  return (
    <picture><source type="image/avif" srcSet={avif(id)} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img sizes={sizes} srcSet={`${src(id, 480)} 480w, ${src(id)} 960w, ${src(id, 1920)} ${r > 1 ? 1920 : 1366}w`} loading={eager ? 'eager' : 'lazy'} src={src(id)}
        width={960} height={Math.round(960 / r)} alt={alt} decoding="async" className={className}
        style={pos ? ({ objectPosition: pos } as CSSProperties) : undefined} />
    </picture>
  );
}
