import SafeImg from "./SafeImg";
import SectionHeading from "./SectionHeading";

// Photos go in /public/home/team/<slug>.jpg
const team = [
  { slug: "praise", name: "Praise Philips", role: "Creative Director" },
  { slug: "elijah", name: "Elijah Akinbayo", role: "Marketing Director" },
  { slug: "ibukun", name: "Ibukun Adeoshun", role: "Content Creator" },
  { slug: "toluwalase", name: "Toluwalase Alowoeshin", role: "Website Developer" },
  { slug: "toluwanimi", name: "Toluwanimi Philips", role: "Product Designer" },
];

function Team() {
  return (
    <section className='relative overflow-hidden bg-dark px-6 py-24 lg:px-16'>
      <div className='relative mx-auto max-w-[1400px]'>
        <SectionHeading dark eyebrow='Our team' title='Get to know us' />
        <div className='no-scrollbar flex gap-2 overflow-x-auto'>
          {team.map((m) => (
            <div key={m.slug} className='relative min-w-[220px] flex-1 overflow-hidden'>
              <SafeImg
                src={`/${m.slug}.png`}
                alt={m.name}
                fallbackLabel={m.name[0]}
                className='aspect-[3/4] w-full object-cover'
              />
              <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 text-white'>
                <p className='text-base font-bold'>{m.name}</p>
                <p className='text-[9px] font-bold uppercase tracking-widest text-white/60'>{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
