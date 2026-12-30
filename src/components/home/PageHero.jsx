// Title block shared by the dark inner pages.
function PageHero({ eyebrow, title, children }) {
  return (
    <header className='mx-auto max-w-[1000px] text-center'>
      {eyebrow && (
        <p className='mb-5 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.35em] text-white/80'>
          <span className='h-px w-8 bg-cream' />
          {eyebrow}
          <span className='h-px w-8 bg-cream' />
        </p>
      )}
      <h1 className='text-balance text-5xl font-bold tracking-[-0.05em] md:text-[88px] md:leading-none'>{title}</h1>
      {children && <p className='mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/70'>{children}</p>}
    </header>
  );
}

export default PageHero;
