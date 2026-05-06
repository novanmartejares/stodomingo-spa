import { Facebook, Globe, Mail, Phone, MapPin } from 'lucide-react';
import { CLINIC } from '../data/content';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="container-page py-14 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="grid place-items-center w-11 h-11 rounded-full bg-white p-1">
              <img src="/images/logo.png" alt="logo" className="w-9 h-9 rounded-full object-cover" />
            </span>
            <div>
              <div className="font-bold text-white leading-tight">
                Sto. Domingo Diagnostic
              </div>
              <div className="text-xs text-slate-400">& Medical Clinic Corp.</div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-slate-400 max-w-md">
            A DOH-accredited tertiary diagnostic and medical clinic serving Metro Manila.
            {CLINIC.tagline}.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={CLINIC.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="grid place-items-center w-10 h-10 rounded-full ring-1 ring-white/10 hover:bg-white/10 transition"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={CLINIC.socials.website}
              target="_blank"
              rel="noopener noreferrer"
              className="grid place-items-center w-10 h-10 rounded-full ring-1 ring-white/10 hover:bg-white/10 transition"
              aria-label="Website"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-4">
            Quick links
          </div>
          <ul className="space-y-2 text-sm">
            {[
              ['Home', 'home'],
              ['About', 'about'],
              ['Services', 'services'],
              ['HMO Partners', 'hmo'],
              ['Activities', 'activities'],
              ['Contact', 'contact'],
            ].map(([label, id]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="hover:text-white transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-4">
            Contact
          </div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-brand-400" />
              <span>{CLINIC.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 mt-0.5 shrink-0 text-brand-400" />
              <span>{CLINIC.phones.slice(0, 3).join(' · ')}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 mt-0.5 shrink-0 text-brand-400" />
              <a href={`mailto:${CLINIC.email}`} className="hover:text-white break-all">
                {CLINIC.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} {CLINIC.name}. All rights reserved.</span>
          <span>Single-page React build · DOH Tertiary Category</span>
        </div>
      </div>
    </footer>
  );
}
