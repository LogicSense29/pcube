import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "./SectionHeading";

const reviews = [
  {
    name: "Mr Akinpelu",
    text: "I absolutely love this! The business cards especially speak bespoke. Everything feels intentional and well thought out, from the details to the overall presentation. It doesn't just look good; it feels like it was made specifically for the brand. Thank you so much for bringing the vision to life. I'm genuinely impressed with the outcome.",
  },
  {
    name: "Dr Rantioluwa",
    text: "The logo is really cool. You did such a great job bringing the idea to life. It feels unique, intentional, and perfectly captures the personality of the brand. You're genuinely very good at what you do. Thank you for coming up with this, I absolutely love it!",
  },
  {
    name: "Mr Tiamiyu Owolabi",
    text: "These flyers are really fine and the quality is exceptional. The designs are clean, professional, and very well put together. You can tell there was a lot of thought and attention to detail behind each one. I'm really impressed with the outcome. Great job!",
  },
];

function Testimonials() {
  return (
    <section className='bg-main-bg px-6 py-24 lg:px-16'>
      <div className='mx-auto max-w-[1400px]'>
        <div className='flex items-end justify-between'>
          <SectionHeading eyebrow='Receipts' title='What Our Clients Say.' />
          <Link
            to='/contact-us'
            className='mb-10 hidden items-center gap-2 rounded-full bg-dark px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-white md:flex'>
            Drop a review <ArrowUpRight size={12} />
          </Link>
        </div>
        <div className='no-scrollbar flex snap-x gap-4 overflow-x-auto pb-2'>
          {reviews.map((r) => (
            <figure
              key={r.name}
              className='flex min-w-[300px] max-w-[360px] flex-1 snap-start flex-col justify-between rounded-2xl border border-primary/10 bg-white p-6'>
              <blockquote className='mb-8 text-xs leading-relaxed text-slate-600'>{r.text}</blockquote>
              <figcaption className='flex items-center gap-3 text-xs font-bold text-slate-800'>
                <span className='grid h-7 w-7 place-items-center rounded-full bg-primary/20 text-[9px] text-primary'>
                  {r.name.split(" ").pop()[0]}
                </span>
                {r.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
