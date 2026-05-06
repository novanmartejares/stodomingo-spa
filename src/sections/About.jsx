import { CheckCircle2, Award, HeartHandshake, Microscope } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';

const PILLARS = [
  {
    icon: Award,
    title: 'DOH-accredited',
    desc: 'Tertiary-category clinic registered with the Department of Health and licensed for advanced diagnostics.',
  },
  {
    icon: Microscope,
    title: '100+ tests under one roof',
    desc: 'Hematology, chemistry, immunology, microbiology and imaging — all in a single clinic visit.',
  },
  {
    icon: HeartHandshake,
    title: 'HMO-friendly',
    desc: 'Direct billing with 16+ major HMO providers. We coordinate your benefits so you don’t have to.',
  },
];

const COMMITMENTS = [
  'Accurate, on-time results',
  'Compassionate, courteous staff',
  'Transparent and reasonable pricing',
  'Continuous staff training',
  'Modern, well-maintained equipment',
  'Strict quality-control protocols',
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-slate-50">
      <div className="container-page">
        <SectionHeader
          eyebrow="About the clinic"
          title="Caring for Filipino families since 1993."
          desc="Sto. Domingo Diagnostic and Medical Clinic Corp. is a tertiary diagnostic and medical clinic in Quezon City, dedicated to delivering accurate, accessible and affordable healthcare to the community."
        />

        <div className="mt-14 grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-200/60 to-brand-50 blur-2xl" />
              <img
                src="/images/about-history.jpg"
                alt="Clinic interior"
                className="rounded-[1.5rem] w-full h-[420px] object-cover shadow-xl ring-1 ring-slate-200"
              />
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-white shadow-xl rounded-2xl px-5 py-4 ring-1 ring-slate-100 max-w-[230px]">
                <div className="text-3xl font-extrabold text-brand-700 leading-none">30+</div>
                <div className="text-xs uppercase tracking-wider text-slate-500 mt-1">
                  Years of trusted service
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 leading-snug">
              A community clinic with hospital-grade diagnostics.
            </h3>
            <p className="mt-4 text-slate-600 leading-relaxed">
              From routine annual physical exams to specialised laboratory panels, we partner with
              patients, employers and physicians to deliver clinical results you can trust. Our
              long-tenured medical technologists, radiologic technologists and physicians work
              under strict quality-control standards to ensure every result is accurate the first
              time.
            </p>

            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {PILLARS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="card p-5">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 grid place-items-center ring-1 ring-brand-100">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="mt-3 font-semibold text-slate-900">{title}</div>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {COMMITMENTS.map((c) => (
                <div key={c} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
