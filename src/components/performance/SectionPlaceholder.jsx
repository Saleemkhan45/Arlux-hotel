export default function SectionPlaceholder({
  className = '',
  containerClassName = 'max-w-[1320px]',
  minHeightClassName = '',
  sectionId,
}) {
  return (
    <div id={sectionId} className={`bg-[#f7f3ed] ${minHeightClassName} ${className}`}>
      <div className={`mx-auto px-4 py-12 sm:px-6 lg:px-8 ${containerClassName}`}>
        <div className="h-3.5 w-28 rounded-full bg-stone-200/90" />
        <div className="mt-6 h-12 max-w-[22rem] rounded-2xl bg-stone-200/80" />
        <div className="mt-4 h-5 max-w-[40rem] rounded-full bg-stone-100" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <div className="h-64 rounded-[1rem] bg-white/80 shadow-[0_16px_34px_rgba(15,23,42,0.04)]" />
          <div className="hidden h-64 rounded-[1rem] bg-white/70 shadow-[0_16px_34px_rgba(15,23,42,0.04)] md:block" />
          <div className="hidden h-64 rounded-[1rem] bg-white/60 shadow-[0_16px_34px_rgba(15,23,42,0.04)] xl:block" />
        </div>
      </div>
    </div>
  );
}
