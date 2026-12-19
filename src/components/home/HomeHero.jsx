import { motion } from "motion/react";
import PillButton from "./PillButton";
import SafeImg from "./SafeImg";

const tags = ["Brand Identity", "Talking Head Videos", "Content Creation", "Video Production", "UI/UX Design", "Social Media"];

// The ribbon is anchored to the photo's left edge (not the section), so its
// end always slides under the photo at any width. Coordinates are the design's
// (1512px canvas) with the photo's left edge at x=840; the viewBox starts at
// y=540 and the path is overdrawn to the left so it bleeds off-screen.
function Squiggle() {
  return (
    <svg
      viewBox='0 540 880 490'
      fill='none'
      aria-hidden='true'
      overflow='visible'
      className='pointer-events-none absolute -z-10 h-[490px] w-[880px] origin-top-right scale-[0.45] sm:scale-[0.6] lg:scale-100'
      style={{ top: 312, right: "calc(100% - 40px)" }}>
      <g stroke='#FFEB8C' strokeWidth='66' strokeLinecap='round' strokeLinejoin='round'>
        {/* main ribbon: enters from the left, ends tucked under the photo */}
        <path d='M -900 975 L -120 935 C 60 925 190 850 290 790 C 340 760 365 760 372 800 C 385 860 395 935 470 935 C 530 935 520 850 508 800 C 495 740 560 700 600 705 C 650 712 680 800 700 880 C 715 940 740 990 765 988 C 800 985 850 900 885 850' />
        {/* the ribbon re-emerging from behind the photo's left edge */}
        <path d='M 812 598 C 812 640 830 670 862 730' />
      </g>
    </svg>
  );
}

function HomeHero() {
  return (
    <section className='relative overflow-hidden bg-primary text-white'>
      <div className='relative mx-auto grid min-h-[820px] max-w-[1400px] items-start gap-12 px-6 pb-72 pt-44 lg:grid-cols-2 lg:px-16'>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className='relative z-20 space-y-7'>
          <h1 className='max-w-[36rem] text-5xl font-bold leading-[0.95] tracking-[-0.05em] md:text-[58px]'>
            Your Brand Deserves to Be Seen, Heard, and Remembered.
          </h1>
          <p className='max-w-lg text-base leading-relaxed text-white/85 md:text-lg'>
            We help ambitious businesses turn ideas into brands that command
            attention, from identity and content to video, digital and social.
          </p>
          <PillButton text='Start a project' to='/onboarding' />
        </motion.div>

        {/* Photo wrapper is the squiggle's anchor; z-10 makes it a stacking
            context so the ribbon (-z-10) sits behind the photo but above the bg. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className='relative z-10 w-full max-w-[531px] justify-self-center lg:justify-self-end'>
          <Squiggle />
          {/* Drop the Velora tote-bag photo at /public/home/hero.jpg */}
          <SafeImg
            src='/home-hero.png'
            alt='Velora tote bag brand work'
            className='aspect-[531/643] w-full rounded-md object-cover shadow-2xl'
          />
        </motion.div>
      </div>

      {/* Marquee */}
      <div className='absolute inset-x-0 bottom-0 overflow-hidden py-8'>
        <div className='flex w-max animate-marquee gap-10 whitespace-nowrap text-2xl tracking-wider md:text-4xl'>
          {[...tags, ...tags].map((t, i) => (
            <span key={i} className='flex items-center gap-10'>
              {t} <span className='text-accent'>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
