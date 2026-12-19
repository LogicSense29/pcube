import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

function BookCall() {
  return (
    <section className='bg-gradient-to-r from-[#1b0057] to-[#2a0094] px-6 py-10 text-white lg:px-16'>
      <div className='mx-auto flex max-w-[1400px] flex-col gap-6 md:flex-row md:items-center md:justify-between'>
        <div>
          <p className='mb-2 text-[9px] uppercase tracking-[0.3em] text-white/50'>Book a call · Strategy</p>
          <h2 className='text-2xl font-bold md:text-3xl'>
            Book a strategy session <span className='text-[#A58BFF]'>with our team.</span>
          </h2>
          <p className='mt-2 text-[10px] uppercase tracking-[0.3em] text-white/60'>
            Together, we'll craft a plan that makes your brand stand out
          </p>
        </div>
        <div className='flex flex-col items-start gap-3 md:items-end'>
          <p className='text-[9px] uppercase tracking-[0.3em] text-white/50'>20 min · No strings</p>
          <div className='flex items-center gap-3'>
            <Link
              to='/contact-us'
              className='flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-900 transition hover:scale-105'>
              Schedule meeting <ArrowUpRight size={12} />
            </Link>
            <span className='grid h-10 w-10 place-items-center rounded-full border border-white/30'>
              <MessageCircle size={14} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BookCall;
