import { Clock, CalendarCheck2, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';
import { CLINIC } from '../data/content';

export default function Hours() {
  return (
    <section className="py-20 md:py-24 bg-brand-700 text-white relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand-500/30 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-brand-900/40 blur-3xl" />

      <div className="container-page relative grid lg:grid-cols-3 gap-8 items-stretch">
        <Reveal className="lg:col-span-1">
          <div className="h-full">
            <p className="eyebrow text-brand-300 mb-3">Operating hours</p>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
              We’re open and ready to serve you.
            </h2>
            <p className="mt-4 text-white/85 leading-relaxed max-w-md">
              Walk-ins are welcome. For HMO consultations and corporate APE bookings, please call
              ahead to reserve a slot.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-brand-100">
              <ShieldCheck className="w-4 h-4" />
              No appointment needed for routine lab tests.
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-2" delay={0.15}>
          <div className="grid sm:grid-cols-3 gap-4">
            {CLINIC.hours.map((h, i) => (
              <div
                key={h.day}
                className="rounded-2xl bg-white/10 backdrop-blur ring-1 ring-white/15 p-5 hover:bg-white/15 transition"
              >
                <div className="w-9 h-9 rounded-xl bg-white/15 grid place-items-center">
                  {i === 2 ? <CalendarCheck2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                </div>
                <div className="mt-4 text-[12px] uppercase tracking-[0.16em] text-brand-200 font-semibold">
                  {h.day}
                </div>
                <div className="mt-1 text-lg font-bold">{h.time}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
