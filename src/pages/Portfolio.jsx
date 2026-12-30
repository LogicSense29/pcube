import { Link } from "react-router-dom";
import DarkPage from "../components/home/DarkPage";
import PageHero from "../components/home/PageHero";
import SafeImg from "../components/home/SafeImg";

// Images go in /public/portfolio/<slug>.jpg
const projects = [
  { slug: "velora", name: "Velora" },
  { slug: "4onix", name: "4ONIX" },
  { slug: "eph", name: "Eph" },
  { slug: "pmcc", name: "Perkins & Martins Construction" },
  { slug: "odara", name: "Odara" },
  { slug: "aacp", name: "AACP" },
  { slug: "emeranda", name: "Emeranda Global Properties" },
  { slug: "munch-republik", name: "Munch Republik" },
  { slug: "alayoor", name: "Alayoor" },
];

function Portfolio() {
  return (
    <DarkPage>
      <section className='mx-auto max-w-[1330px]'>
        <PageHero eyebrow='View all below' title='Branding Projects' />
        <div className='mt-20' />

        <div className='grid gap-x-8 gap-y-14 md:grid-cols-2'>
          {projects.map((p) => (
            <article key={p.slug} className='group'>
              <div className='overflow-hidden bg-white/5'>
                <SafeImg
                  src={`/portfolio/${p.slug}.jpg`}
                  alt={`${p.name} branding`}
                  fallbackLabel={p.name[0]}
                  className='aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105'
                />
              </div>
              <h2 className='mt-4 text-2xl font-medium tracking-tight md:text-[28px]'>{p.name}</h2>
              <Link
                to='/contact-us'
                className='mt-1 inline-block text-[10px] font-bold uppercase tracking-[0.3em] text-white/80 transition hover:text-cream'>
                View projects
              </Link>
            </article>
          ))}
        </div>
      </section>
    </DarkPage>
  );
}

export default Portfolio;
