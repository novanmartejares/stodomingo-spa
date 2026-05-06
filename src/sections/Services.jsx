import {
  Microscope,
  ScanLine,
  HeartPulse,
  Stethoscope,
  Ear,
  Truck,
  ShieldCheck,
  Syringe,
  ArrowUpRight,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { SERVICES } from '../data/content';

const ICONS = {
  Microscope,
  ScanLine,
  HeartPulse,
  Stethoscope,
  Ear,
  Truck,
  ShieldCheck,
  Syringe,
};

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          eyebrow="What we offer"
          title="Comprehensive diagnostic services."
          desc="Everything you need for routine check-ups, pre-employment screening, and corporate health programs — all in one accredited clinic."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon] || Microscope;
            return (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="card p-6 h-full group">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 grid place-items-center ring-1 ring-brand-100 group-hover:from-brand-700 group-hover:to-brand-600 group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                      {s.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-brand-700 transition-colors mt-1" />
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
