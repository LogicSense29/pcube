import { useState } from "react";
import { Check, Copy } from "lucide-react";
import DarkPage from "../components/home/DarkPage";
import PageHero from "../components/home/PageHero";
import EmailCta from "../components/home/EmailCta";
import SectionHeading from "../components/home/SectionHeading";
import { SITE_URL } from "../data/site";

const steps = [
  ["Share", "Send a business you know to PCUBE Studio."],
  ["Introduce", "Tell us who they are, or have them mention your name when they reach out."],
  ["We take care of them", "We handle the brief, the work and the follow-through."],
];

function Referral() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the link is still visible to copy by hand */
    }
  };

  return (
    <DarkPage>
      <PageHero eyebrow='Referral' title='Know a brand that needs us?'>
        The best work comes from people who trust us. If you know someone who needs a brand that stands out, introduce us.
      </PageHero>

      <section className='mx-auto mt-24 max-w-[1000px]'>
        <SectionHeading dark eyebrow='How it works' title='Three simple steps' />
        <ol className='grid gap-3 md:grid-cols-3'>
          {steps.map(([t, d], i) => (
            <li key={t} className='relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 pt-16'>
              <span className='absolute right-5 top-3 text-5xl font-bold text-white/10'>0{i + 1}</span>
              <h3 className='mb-2 text-lg font-bold'>{t}</h3>
              <p className='text-sm leading-relaxed text-white/65'>{d}</p>
            </li>
          ))}
        </ol>

        <div className='mt-10 flex flex-wrap items-center justify-between gap-4 rounded-full border border-white/20 py-2 pl-7 pr-2'>
          <span className='text-lg'>{SITE_URL.replace("https://", "")}</span>
          <button
            type='button'
            onClick={copy}
            className='flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-widest transition hover:scale-105'>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Copied" : "Copy link"}
          </button>
        </div>
      </section>

      <EmailCta label='Refer someone' subject='Referral: introducing a business'>
        Rewards for referrals are still being finalised. Reach out and we'll tell you what we can offer.
      </EmailCta>
    </DarkPage>
  );
}

export default Referral;
