import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxItem {
  src: string;
  alt: string;
  title?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const item = items[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKey);
    dialogRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, items.length, onClose, onNavigate]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={item.title ?? item.alt}
        tabIndex={-1}
        className="relative flex max-h-full max-w-5xl flex-col items-center outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image"
          className="absolute -top-12 right-0 rounded-md p-2 text-white/80 hover:text-white"
        >
          <X size={26} />
        </button>

        <img
          src={item.src}
          alt={item.alt}
          className="max-h-[80vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
        />

        {item.title && <p className="mt-4 text-center text-sm text-slate-300">{item.title}</p>}

        {items.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => onNavigate((index - 1 + items.length) % items.length)}
              className="absolute left-0 top-1/2 -translate-x-14 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 max-lg:hidden"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => onNavigate((index + 1) % items.length)}
              className="absolute right-0 top-1/2 -translate-x-[-3.5rem] -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 max-lg:hidden"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
