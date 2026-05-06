import Reveal from './Reveal';

export default function SectionHeader({ eyebrow, title, desc, align = 'center' }) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <Reveal>
      <div className={`max-w-2xl ${alignClass}`}>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="section-title">{title}</h2>
        <div className={`section-rule mt-4 ${align === 'center' ? 'mx-auto' : ''}`} />
        {desc && <p className="mt-5 text-slate-600 leading-relaxed">{desc}</p>}
      </div>
    </Reveal>
  );
}
