import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL } from "../../data/site";

function EmailCta({ label, subject, children }) {
  const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
  return (
    <section className='mx-auto mt-24 max-w-[1000px] rounded-3xl border border-white/15 bg-white/[0.03] p-10 text-center md:p-14'>
      <p className='mx-auto max-w-xl text-xl leading-relaxed text-white/80'>{children}</p>
      <a
        href={href}
        className='mt-8 inline-flex items-center gap-3 rounded-full bg-cream px-8 py-4 text-xs font-bold uppercase tracking-widest text-primary transition hover:scale-105'>
        {label} <ArrowUpRight size={14} />
      </a>
      <p className='mt-4 text-sm text-white/50'>{CONTACT_EMAIL}</p>
    </section>
  );
}

export default EmailCta;
