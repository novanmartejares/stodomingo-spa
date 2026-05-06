import { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { CLINIC } from '../data/content';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Inquiry from ${data.get('name') || 'Website'}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')}\n\n${data.get('message')}`,
    );
    window.location.href = `mailto:${CLINIC.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-slate-50">
      <div className="container-page">
        <SectionHeader
          eyebrow="Get in touch"
          title="Visit our clinic or send us a message."
          desc="We're conveniently located along Quezon Avenue. Walk-ins welcome — or call us to plan your visit."
        />

        <div className="mt-14 grid lg:grid-cols-12 gap-8">
          {/* Info */}
          <Reveal className="lg:col-span-5">
            <div className="card p-7 h-full">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 grid place-items-center ring-1 ring-brand-100 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-brand-700 font-bold">Address</div>
                    <p className="mt-1 text-slate-700 leading-relaxed">{CLINIC.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 grid place-items-center ring-1 ring-brand-100 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-brand-700 font-bold">Phone & Mobile</div>
                    <ul className="mt-1 space-y-1">
                      {CLINIC.phones.map((p) => (
                        <li key={p}>
                          <a
                            href={`tel:${p.replace(/\D/g, '')}`}
                            className="text-slate-700 hover:text-brand-700 transition-colors"
                          >
                            {p}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 grid place-items-center ring-1 ring-brand-100 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-[0.18em] text-brand-700 font-bold">Email</div>
                    <a
                      href={`mailto:${CLINIC.email}`}
                      className="mt-1 block text-slate-700 hover:text-brand-700 transition-colors break-all"
                    >
                      {CLINIC.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 rounded-xl overflow-hidden ring-1 ring-slate-200">
                <iframe
                  title="Sto. Domingo Clinic location"
                  width="100%"
                  height="220"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(CLINIC.address)}&output=embed`}
                />
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal className="lg:col-span-7" delay={0.1}>
            <form onSubmit={onSubmit} className="card p-7 grid sm:grid-cols-2 gap-4">
              <Field name="name" label="Your name" placeholder="Juan Dela Cruz" required />
              <Field name="email" type="email" label="Email" placeholder="you@example.com" required />
              <Field name="phone" label="Phone" placeholder="0917 000 0000" />
              <Field name="subject" label="Subject" placeholder="Inquiry about a test" />
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-[0.16em] text-slate-500 font-bold mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  rows="5"
                  required
                  placeholder="How can we help?"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 outline-none transition"
                />
              </div>
              <div className="sm:col-span-2 flex items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                  Submitting opens your email client with the message pre-filled.
                </p>
                <button type="submit" className="btn btn-primary">
                  {sent ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> Sent
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Send message
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ name, label, type = 'text', placeholder, required = false }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.16em] text-slate-500 font-bold mb-2">
        {label}
      </span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 outline-none transition"
      />
    </label>
  );
}
