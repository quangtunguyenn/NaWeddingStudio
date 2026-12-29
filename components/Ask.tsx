'use client';
import type { ReactNode } from 'react';
import { services } from '@/lib/picks';

/** Nút đưa tới form, đồng thời tích sẵn dịch vụ khách vừa xem. */
export default function Ask({ dv, children, className = 'btn', onClick }: { dv?: string; children: ReactNode; className?: string; onClick?: () => void }) {
  return <a className={className} href="#dat-lich" onClick={() => { if (dv) services.add(dv); onClick?.(); }}>{children}</a>;
}
