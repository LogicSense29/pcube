import { useMemo, useState } from "react";
import { ChevronDown, ChevronLeft, Search } from "lucide-react";
import { Link } from "react-router-dom";
import DarkPage from "../components/home/DarkPage";
import PageHero from "../components/home/PageHero";
import { services } from "../data/services";
import { CONTACT_EMAIL } from "../data/site";

function Services() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(services[0].name);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return services;
    return services.filter(
      (s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <DarkPage>
      <section className='mx-auto max-w-[1000px]'>
        <PageHero title='Our Services' />

        <form
          role='search'
          onSubmit={(e) => e.preventDefault()}
          className='mx-auto mt-14 flex max-w-[700px] items-center rounded-full bg-white p-1.5 pl-7 shadow-[0_0_40px_rgba(255,255,255,0.12)]'>
          <label htmlFor='service-search' className='sr-only'>Search services</label>
          <input
            id='service-search'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='what can we do for you?'
            className='h-14 flex-1 bg-transparent text-lg tracking-tight text-slate-900 outline-none placeholder:text-slate-700'
          />
          <button
            type='submit'
            aria-label='Search'
            className='grid h-14 w-14 place-items-center rounded-full bg-primary text-white transition hover:scale-105'>
            <Search size={20} />
          </button>
        </form>

        <ul className='mt-20'>
          {results.map((s) => {
            const isOpen = open === s.name;
            return (
              <li key={s.name} className='border-b border-white/70'>
                <div className='flex items-center gap-4 py-5'>
                  <span className='h-5 w-5 shrink-0 rounded-full bg-primary' />
                  <button
                    type='button'
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : s.name)}
                    className='flex-1 text-left text-2xl font-medium tracking-tight md:text-[32px]'>
                    {s.name}
                  </button>
                  <Link
                    to='/portfolio'
                    className='text-lg text-[#0A63FF] transition hover:text-white md:text-xl'>
                    View Projects
                  </Link>
                  <button
                    type='button'
                    aria-label={isOpen ? `Collapse ${s.name}` : `Expand ${s.name}`}
                    onClick={() => setOpen(isOpen ? null : s.name)}
                    className='grid h-8 w-8 place-items-center'>
                    {isOpen ? <ChevronDown size={22} /> : <ChevronLeft size={22} />}
                  </button>
                </div>
                {/* grid-rows trick: animates height without measuring */}
                <div
                  className={`grid pl-9 transition-[grid-template-rows] duration-300 ${
                    isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
                  }`}>
                  <p className='overflow-hidden text-lg text-white/60 md:text-xl'>{s.description}</p>
                </div>
              </li>
            );
          })}
          {results.length === 0 && (
            <li className='py-10 text-center text-white/60'>
              Nothing matches "{query}". Try “video” or “brand”, or{" "}
              <Link to='/contact-us' className='text-[#0A63FF] underline'>tell us what you need</Link>.
            </li>
          )}
        </ul>
      </section>

      <section className='mx-auto mt-32 max-w-[1300px] text-center'>
        <p className='text-2xl tracking-tight md:text-3xl'>Get In Touch</p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className='mt-2 block break-words text-4xl font-bold tracking-[-0.05em] transition hover:text-cream sm:text-6xl lg:text-[96px] lg:leading-none'>
          {CONTACT_EMAIL.replace(/^./, (c) => c.toUpperCase())}
        </a>
      </section>
    </DarkPage>
  );
}

export default Services;
