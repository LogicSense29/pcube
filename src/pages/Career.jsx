import DarkPage from "../components/home/DarkPage";
import PageHero from "../components/home/PageHero";
import EmailCta from "../components/home/EmailCta";
import SectionHeading from "../components/home/SectionHeading";

// Add real openings here: { title, type, location, description }.
const openings = [];

const perks = [
  ["Work that ships", "Real brands, real launches. Your work is seen, not shelved."],
  ["Small team, big ownership", "You'll own your craft from brief to delivery."],
  ["Craft first", "We sweat the details: layout, spacing, type, color."],
];

function Career() {
  return (
    <DarkPage>
      <PageHero eyebrow='Career' title='Build brands with us'>
        We're a creative studio of designers, developers and storytellers who care about getting it right.
      </PageHero>

      <section className='mx-auto mt-24 max-w-[1000px]'>
        <SectionHeading dark eyebrow='Why PCUBE' title='What it is like here' />
        <div className='grid gap-3 md:grid-cols-3'>
          {perks.map(([t, d]) => (
            <article key={t} className='rounded-2xl border border-white/10 bg-white/[0.04] p-6'>
              <h3 className='mb-2 text-lg font-bold'>{t}</h3>
              <p className='text-sm leading-relaxed text-white/65'>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className='mx-auto mt-24 max-w-[1000px]'>
        <SectionHeading dark eyebrow='Open roles' title='Current openings' />
        {openings.length === 0 ? (
          <p className='border-y border-white/15 py-8 text-lg text-white/70'>
            No open roles right now, but we always want to hear from great people.
          </p>
        ) : (
          <ul>
            {openings.map((o) => (
              <li key={o.title} className='border-b border-white/15 py-6'>
                <h3 className='text-2xl font-medium'>{o.title}</h3>
                <p className='text-sm text-white/60'>{o.type} · {o.location}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <EmailCta label='Send your portfolio' subject='Application: PCUBE Studio'>
        Tell us what you do best and share your portfolio or CV. We'll be in touch when a fit opens up.
      </EmailCta>
    </DarkPage>
  );
}

export default Career;
