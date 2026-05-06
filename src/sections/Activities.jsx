import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { ACTIVITIES } from '../data/content';

export default function Activities() {
  return (
    <section id="activities" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          eyebrow="Latest news"
          title="Activities & community outreach."
          desc="We invest in our communities through medical missions, mobile X-ray rollouts and continuous-education drives."
        />

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {ACTIVITIES.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <article className="card overflow-hidden h-full group">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={a.img}
                    alt={a.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider bg-white/90 backdrop-blur text-brand-700 px-2.5 py-1 rounded-full ring-1 ring-white/60">
                    Outreach
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900">{a.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{a.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
