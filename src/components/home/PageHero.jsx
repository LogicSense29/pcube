// Title block shared by the dark inner pages.
function PageHero({ eyebrow, title, children }) {
  return (
    <header className='mx-auto max-w-[1000px] text-center'>
      {eyebrow && (
        <p className='mb-5 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.35em] text-white/80'>
          {eyebrow}
        </p>
      )}
      <h1 className='text-balance text-4xl font-bold tracking-tight md:text-5xl'>{title}</h1>
      {children && <p className='mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70'>{children}</p>}
    </header>
  );
}

export default PageHero;
