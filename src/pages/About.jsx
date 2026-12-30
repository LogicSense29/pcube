import { Link } from "react-router-dom";
import DarkPage from "../components/home/DarkPage";
import PageHero from "../components/home/PageHero";
import SectionHeading from "../components/home/SectionHeading";
import SafeImg from "../components/home/SafeImg";
import { services } from "../data/services";

const pillars = [
  ["Power", "The strength of clean, bold, confident visuals that instantly communicate."],
  ["Precision", "The attention to detail that makes every element align, balance, and flow perfectly."],
  ["Purpose", "The reason behind every design decision, the logic that makes the design work."],
];

const values = [
  ["Honesty & Transparency", "We communicate openly and work with integrity. No fluff, no hidden agendas."],
  ["Aesthetic Excellence", "Beauty is not optional; it's a standard. Every piece is crafted to delight."],
  ["Purpose-Driven", "Every design decision has meaning. We create solutions that solve problems."],
  ["Precision", "We obsess over every element: layout, spacing, typography, color."],
  ["Functionality", "Design must work. Practical, effective, and impactful media assets."],
  ["Creativity with Impact", "Bold ideas brought to life while keeping them practical and purposeful."],
  ["Client-Centric", "We listen, understand, and adapt our work to truly meet your needs."],
  ["Reliability", "Trust PCUBE to deliver consistently high-quality work, on time."],
];

function About() {
  return (
    <DarkPage>
      <PageHero eyebrow='About us' title='About PCUBE'>
        We are the bridge between your perception and your reality.
      </PageHero>

      {/* Brand story */}
      <section className='mx-auto mt-28 grid max-w-[1200px] items-center gap-14 lg:grid-cols-2'>
        <SafeImg
          src='/Praise.png'
          alt='Praise Philips, Creative Director'
          fallbackLabel='P'
          className='aspect-[4/5] w-full rounded-md object-cover'
        />
        <div className='space-y-6'>
          <SectionHeading dark eyebrow='Brand story' title='Honest, personal & aesthetic-driven.' />
          <p className='text-lg leading-relaxed text-white/75'>
            <b className='text-white'>PCUBE</b> was created from a simple truth: design should be beautiful, and it
            should work. No excuses. No complications. No empty storytelling.
          </p>
          <p className='text-lg leading-relaxed text-white/75'>
            As a designer obsessed with aesthetics, clarity, and functionality, I (Praise Philips) built PCUBE around
            the things I value most: honesty, intentionality, and results. I don't believe in designing for applause;
            I design for impact. Every visual, every layout, every interaction must feel good, look good, and work
            flawlessly in the real world.
          </p>
        </div>
      </section>

      {/* P3 */}
      <section className='mx-auto mt-32 max-w-[1200px]'>
        <SectionHeading dark eyebrow='What we stand on' title='The P3 Foundation' />
        <div className='grid gap-3 md:grid-cols-3'>
          {pillars.map(([title, desc], i) => (
            <article key={title} className='relative rounded-2xl border border-white/10 bg-white/[0.04] p-8 pt-20'>
              <span className='absolute right-6 top-4 text-6xl font-bold text-white/10'>0{i + 1}</span>
              <h3 className='mb-3 text-2xl font-bold'>{title}</h3>
              <p className='text-sm leading-relaxed text-white/65'>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className='mx-auto mt-32 max-w-[1200px]'>
        <SectionHeading dark eyebrow='How we work' title='PCUBE Values' />
        <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          {values.map(([title, desc]) => (
            <article key={title} className='rounded-2xl border border-white/10 p-6 transition hover:border-primary/60 hover:bg-white/[0.04]'>
              <h3 className='mb-2 text-base font-bold'>{title}</h3>
              <p className='text-sm leading-relaxed text-white/60'>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Capabilities: same list as the Services page */}
      <section className='mx-auto mt-32 max-w-[1200px]'>
        <SectionHeading dark eyebrow='What we do' title='Our Capabilities' />
        <ul className='grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3'>
          {services.map((s) => (
            <li key={s.name} className='flex items-center gap-4 border-b border-white/15 py-5 text-lg'>
              <span className='h-3 w-3 rounded-full bg-primary' />
              {s.name}
            </li>
          ))}
        </ul>
        <Link to='/services' className='mt-8 inline-block text-lg text-[#0A63FF] transition hover:text-white'>
          See all services
        </Link>
      </section>

      <section className='mt-32 text-center'>
        <p className='text-2xl tracking-tight md:text-3xl'>Let's build something</p>
        <Link
          to='/contact-us'
          className='mt-6 inline-block rounded-full bg-cream px-8 py-4 text-xs font-bold uppercase tracking-widest text-primary transition hover:scale-105'>
          Start a project
        </Link>
      </section>
    </DarkPage>
  );
}

export default About;
