import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { HERO_SLIDES, STATS } from '../data/content';

export default function Hero() {
  const [i, setI] = useState(0);
  const next = useCallback(() => setI((c) => (c + 1) % HERO_SLIDES.length), []);
  const prev = useCallback(() => setI((c) => (c - 1 + HERO_SLIDES.length) % HERO_SLIDES.length), []);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const slide = HERO_SLIDES[i];

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative isolate min-h-[100svh] overflow-hidden bg-slate-900">
      {/* Slides */}
      <AnimatePresence>
        <motion.div
          key={i}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={slide.img}
            alt={slide.title}
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-slate-950/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Decorative grid */}
      <div className="bg-grid absolute inset-0 opacity-30 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 container-page pt-32 pb-24 md:pt-40 md:pb-32 grid md:grid-cols-12 gap-10 items-end min-h-[100svh]">
        <div className="md:col-span-8 lg:col-span-7 text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-700/90 backdrop-blur px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white ring-1 ring-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-300 animate-pulse" />
                {slide.eyebrow}
              </span>
              <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05] tracking-tight text-white drop-shadow-lg max-w-3xl">
                {slide.title}
              </h1>
              <p className="mt-5 text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
                {slide.desc}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => scrollTo('services')} className="btn btn-primary">
              Explore services
              <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => scrollTo('contact')} className="btn btn-ghost">
              Visit our clinic
            </button>
          </div>

          <div className="mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70">
            <ShieldCheck className="w-4 h-4 text-brand-300" />
            DOH Tertiary Category · HMO Accredited
          </div>
        </div>

        {/* Stats card */}
        <motion.div
          className="md:col-span-4 lg:col-span-5 md:justify-self-end w-full max-w-md"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="rounded-2xl bg-white/10 backdrop-blur-md ring-1 ring-white/20 p-6 grid grid-cols-2 gap-4 text-white">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                <div className="text-2xl md:text-3xl font-extrabold tracking-tight text-brand-300">
                  {s.value}
                </div>
                <div className="text-[12px] uppercase tracking-[0.16em] text-white/75 mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-6 left-0 right-0 z-10 container-page flex items-center justify-between text-white/85">
        <div className="flex items-center gap-2">
          <button
            onClick={prev}
            className="grid place-items-center w-10 h-10 rounded-full ring-1 ring-white/30 hover:bg-white/10 transition"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="grid place-items-center w-10 h-10 rounded-full ring-1 ring-white/30 hover:bg-white/10 transition"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <span className="ml-2 text-xs tabular-nums">
            {String(i + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-1.5">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === i ? 'w-8 bg-white' : 'w-3 bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
