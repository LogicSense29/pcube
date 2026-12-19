import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SafeImg from "./SafeImg";
import SectionHeading from "./SectionHeading";

// Images go in /public/home/projects/<slug>.jpg
const projects = [
  { slug: "velora", name: "Velora, USA", tag: "Branding", tall: true },
  { slug: "edify", name: "Edify Creatives", tag: "Branding" },
  { slug: "foodhut", name: "Foodhut, United Kingdom", tag: "Social Media Management" },
  { slug: "pmcc", name: "PMCC, Lagos", tag: "Branding" },
  { slug: "archstone", name: "Archstone Realtors, Ibadan", tag: "Talking Head Video" },
  { slug: "emeranda", name: "Emeranda Global, Ibadan", tag: "Branding" },
  { slug: "heditus", name: "Heditus Technologies", tag: "Talking Head Video" },
  { slug: "taptap", name: "Taptap Chat, Germany", tag: "UI/UX Design" },
];

function Card({ p, className = "" }) {
  return (
    <Link
      to='/portfolio'
      className={`group relative block overflow-hidden rounded-md bg-dark ${className}`}>
      <SafeImg
        src={`/home/projects/${p.slug}.jpg`}
        alt={p.name}
        fallbackLabel={p.name[0]}
        className='absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105'
      />
      <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent' />
      <span className='absolute left-3 top-3 rounded-full border border-white/30 px-2.5 py-1 text-[8px] font-bold uppercase tracking-widest text-white'>
        {p.tag}
      </span>
      <div className='absolute bottom-4 left-4 text-white'>
        <p className={`font-bold ${p.tall ? "text-3xl" : "text-lg"}`}>{p.name}</p>
        <p className='mt-1 text-[9px] font-bold uppercase tracking-[0.3em] text-white/70'>View work</p>
      </div>
    </Link>
  );
}

function ProjectsGrid() {
  const [velora, ...rest] = projects;
  return (
    <section className='bg-main-bg px-6 py-24 lg:px-16'>
      <div className='mx-auto max-w-[1400px]'>
        <div className='flex items-end justify-between'>
          <SectionHeading eyebrow='Few work' title='Projects.' />
          <Link
            to='/portfolio'
            className='mb-10 flex items-center gap-2 border-b border-dark pb-1 text-[10px] font-bold uppercase tracking-widest text-dark'>
            All projects <ArrowRight size={12} />
          </Link>
        </div>

        {/* Left column: Velora (tall) + PMCC. Right: 2-col grid of 6. */}
        <div className='grid gap-3 lg:grid-cols-[1fr_2fr]'>
          <div className='grid gap-3 lg:grid-rows-[2fr_1fr]'>
            <Card p={velora} className='min-h-[360px]' />
            <Card p={rest[2]} className='min-h-[200px]' />
          </div>
          <div className='grid gap-3 sm:grid-cols-2'>
            {[rest[0], rest[1], rest[3], rest[4], rest[5], rest[6]].map((p) => (
              <Card key={p.slug} p={p} className='min-h-[200px]' />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectsGrid;
