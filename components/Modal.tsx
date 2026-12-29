'use client';
import { useEffect, useRef, type KeyboardEvent, type ReactNode, type TouchEvent } from 'react';

export default function Modal({ id, label, onClose, children, ...on }: { id: string; label: string; onClose: () => void; children: ReactNode; onKeyDown?: (e: KeyboardEvent) => void; onTouchStart?: (e: TouchEvent) => void; onTouchEnd?: (e: TouchEvent) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!, html = document.documentElement;
    if (!d.open) d.showModal();
    html.style.overflow = 'hidden';
    return () => { html.style.overflow = ''; };
  }, []);
  return <dialog ref={ref} id={id} aria-label={label} onClose={onClose} onCancel={e => { e.preventDefault(); onClose(); }} {...on}>{children}<button className="close" type="button" onClick={onClose}>Đóng</button></dialog>;
}
