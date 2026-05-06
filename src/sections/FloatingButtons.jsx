import { useEffect, useState } from 'react';
import { ArrowUp, Phone } from 'lucide-react';
import { CLINIC } from '../data/content';

export default function FloatingButtons() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <a
        href={`tel:${CLINIC.phones[0].replace(/\D/g, '')}`}
        className="grid place-items-center w-12 h-12 rounded-full bg-brand-700 text-white shadow-lg ring-4 ring-brand-700/15 hover:bg-brand-600 transition"
        aria-label="Call clinic"
      >
        <Phone className="w-5 h-5" />
      </a>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`grid place-items-center w-11 h-11 rounded-full bg-white text-slate-700 shadow-lg ring-1 ring-slate-200 hover:bg-slate-50 transition ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
