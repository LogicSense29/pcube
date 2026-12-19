import SectionHeading from "./SectionHeading";

const services = [
  ["Brand Identity", "Build a distinctive visual identity that makes your brand recognizable and memorable."],
  ["Content Creation", "Develop strategic content that keeps your brand relevant, engaging and consistent."],
  ["UI/UX Design", "Design intuitive digital experiences that are easy to use and built around your users."],
  ["Video Production", "Turn your ideas into high quality visual stories that connect with your audience."],
  ["Commercials & Ads", "Create attention grabbing campaigns designed to communicate your value and drive action."],
  ["Social Media Management", "Manage your social presence with consistent content, strategy and audience engagement."],
  ["Talking Head Videos", "Create professional, engaging videos that put your message and personality at the forefront."],
  ["Website Development", "Build modern, functional websites that give your brand a strong digital presence."],
  ["Social Media Design", "Create scroll stopping visuals that communicate your message and strengthen your brand online."],
];

function ServicesGrid() {
  return (
    <section id='services' className='bg-white px-6 py-24 lg:px-16'>
      <div className='mx-auto max-w-[1400px]'>
        <SectionHeading eyebrow='What we do' title='Our Services' />
        <div className='grid gap-3 md:grid-cols-2 lg:grid-cols-3'>
          {services.map(([title, desc], i) => (
            <article
              key={title}
              className='group relative rounded-2xl border border-primary/10 bg-[#F7F5FF] p-6 pt-16 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg'>
              <span className='absolute right-5 top-3 text-5xl font-bold text-slate-300 transition group-hover:text-primary/30'>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className='mb-2 text-lg font-bold text-slate-900'>{title}</h3>
              <p className='text-xs leading-relaxed text-slate-600'>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesGrid;
