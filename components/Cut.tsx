import type { CSSProperties } from 'react';
import sizes from '@/lib/cut-sizes.json';

const S = sizes as unknown as Record<string, [number, number]>;

/** Nhân vật đã tách nền, xuất tới đúng cỡ ảnh gốc để luôn nét. `view` là bề rộng hiển thị thật, để máy chọn đúng cỡ. */
export default function Cut({ id, alt, className, eager, style, view = '(max-width:820px) 95vw, 45vw' }: { id: number; alt: string; className?: string; eager?: boolean; style?: CSSProperties; view?: string }) {
  const [w, h] = S[id], at = (k: number) => Math.round((k * w) / h);
  const set = [`/cut/${id}-700.webp ${at(700)}w`, h > 1350 && `/cut/${id}-1300.webp ${at(1300)}w`, `/cut/${id}-full.webp ${w}w`].filter(Boolean).join(', ');
  const avif = [...[700, 1000, 1300].filter(k => k < h - 50).map(k => `/cut/${id}-${k}.avif ${at(k)}w`), `/cut/${id}-full.avif ${w}w`].join(', ');
  return (
    <picture><source type="image/avif" srcSet={avif} sizes={view} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={className} sizes={view} srcSet={set} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} src={`/cut/${id}-full.webp`}
        width={w} height={h} alt={alt} decoding="async" draggable={false} style={{ aspectRatio: `${w}/${h}`, ...style }} />
    </picture>
  );
}
