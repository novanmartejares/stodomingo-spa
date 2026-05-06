import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { HMO_PARTNERS } from '../data/content';

export default function HMO() {
  // Duplicate list for seamless marquee.
  const loop = [...HMO_PARTNERS, ...HMO_PARTNERS];
  return (
    <section id="hmo" className="py-24 md:py-32 bg-gradient-to-b from-white via-brand-50/40 to-white relative overflow-hidden">
      <div className="container-page relative">
        <SectionHeader
          eyebrow="HMO Accredited"
          title="We accept all major HMO providers."
          desc="Direct billing with 16+ HMO partners — bring your member ID and we'll handle the rest."
        />
      </div>

      <div className="mt-12 relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
        <Reveal>
          <div className="marquee py-6">
            {loop.map((p, i) => (
              <div
                key={`${p.name}-${i}`}
                className="shrink-0 flex flex-col items-center justify-center bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm px-6 py-4 w-44 h-28 hover:shadow-lg hover:-translate-y-0.5 transition"
                title={p.name}
              >
                <img
                  src={p.logo}
                  alt={p.name}
                  className="max-h-12 max-w-[120px] object-contain"
                  loading="lazy"
                />
                <span className="mt-2 text-[10px] uppercase tracking-wider text-slate-500 font-semibold text-center leading-tight">
                  {p.name}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="container-page mt-10 grid sm:grid-cols-3 gap-3 max-w-3xl mx-auto text-center">
        {[
          { k: 'Step 1', v: 'Bring your HMO card & valid ID' },
          { k: 'Step 2', v: 'Present your LOA / approval slip' },
          { k: 'Step 3', v: 'Get your tests and results' },
        ].map((s) => (
          <div key={s.k} className="rounded-2xl bg-white ring-1 ring-slate-200 p-5 shadow-sm">
            <div className="text-xs uppercase tracking-[0.18em] text-brand-700 font-bold">
              {s.k}
            </div>
            <div className="mt-1 text-sm text-slate-700">{s.v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
