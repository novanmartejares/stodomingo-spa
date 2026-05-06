import { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { CLINIC } from '../data/content';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'hmo', label: 'HMO Partners' },
  { id: 'activities', label: 'Activities' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const goTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-md shadow-[0_4px_20px_-12px_rgba(15,23,42,0.25)] border-b border-slate-200/70'
          : 'bg-transparent'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <button
          onClick={() => goTo('home')}
          className="flex items-center gap-3 text-left"
          aria-label="Sto. Domingo Diagnostic and Medical Clinic Corp."
        >
          <span className="grid place-items-center w-10 h-10 rounded-full bg-white shadow-md ring-1 ring-slate-200 overflow-hidden">
            <img src="/images/logo.png" alt="logo" className="w-9 h-9 object-cover rounded-full" />
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className={`text-[13px] font-bold ${scrolled ? 'text-slate-900' : 'text-white drop-shadow'}`}>
              Sto. Domingo Diagnostic
            </span>
            <span className={`text-[11px] ${scrolled ? 'text-slate-500' : 'text-white/85'}`}>
              & Medical Clinic Corp.
            </span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => goTo(l.id)}
              className={`relative px-3 py-2 text-[13px] font-semibold uppercase tracking-wide transition-colors ${
                scrolled
                  ? active === l.id
                    ? 'text-brand-700'
                    : 'text-slate-600 hover:text-brand-700'
                  : active === l.id
                    ? 'text-white'
                    : 'text-white/85 hover:text-white'
              }`}
            >
              {l.label}
              <span
                className={`absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full transition-transform origin-center ${
                  active === l.id ? 'scale-x-100' : 'scale-x-0'
                } ${scrolled ? 'bg-brand-700' : 'bg-white'}`}
              />
            </button>
          ))}
          <a
            href={`tel:${CLINIC.phones[0].replace(/\D/g, '')}`}
            className={`ml-3 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition ${
              scrolled
                ? 'bg-brand-700 text-white hover:bg-brand-600'
                : 'bg-white/90 text-brand-700 hover:bg-white'
            }`}
          >
            <Phone className="w-4 h-4" />
            Call us
          </a>
        </nav>

        <button
          className="md:hidden p-2 rounded-md"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? (
            <X className={scrolled ? 'text-slate-900' : 'text-white'} />
          ) : (
            <Menu className={scrolled ? 'text-slate-900' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 bg-white border-t border-slate-200 ${
          open ? 'max-h-[480px]' : 'max-h-0'
        }`}
      >
        <div className="container-page py-3 flex flex-col">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => goTo(l.id)}
              className={`text-left py-3 text-sm font-semibold uppercase tracking-wide border-b border-slate-100 ${
                active === l.id ? 'text-brand-700' : 'text-slate-700'
              }`}
            >
              {l.label}
            </button>
          ))}
          <a
            href={`tel:${CLINIC.phones[0].replace(/\D/g, '')}`}
            className="mt-3 mb-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Phone className="w-4 h-4" />
            Call us — {CLINIC.phones[0]}
          </a>
        </div>
      </div>
    </header>
  );
}
