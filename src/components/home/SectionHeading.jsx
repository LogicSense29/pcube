function SectionHeading({ eyebrow, title, dark }) {
  return (
    <div className='mb-10'>
      <p className={`mb-3 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.35em] ${dark ? "text-white" : "text-dark"}`}>
        <span className='h-px w-8 bg-cream' />
        {eyebrow}
      </p>
      <h2 className={`text-3xl font-bold md:text-4xl ${dark ? "text-white" : "text-slate-900"}`}>{title}</h2>
    </div>
  );
}

export default SectionHeading;
