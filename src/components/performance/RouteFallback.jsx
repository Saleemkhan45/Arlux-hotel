export default function RouteFallback() {
  return (
    <div className="bg-[#f7f3ed]">
      <div className="mx-auto flex min-h-[60vh] max-w-[1280px] items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="w-full rounded-[1rem] border border-stone-200/80 bg-white/80 px-6 py-10 shadow-[0_18px_40px_rgba(15,23,42,0.04)]">
          <div className="h-3 w-28 rounded-full bg-stone-200" />
          <div className="mt-5 h-12 max-w-[22rem] rounded-2xl bg-stone-200/90" />
          <div className="mt-4 h-5 max-w-[36rem] rounded-full bg-stone-100" />
          <div className="mt-2 h-5 max-w-[28rem] rounded-full bg-stone-100" />
        </div>
      </div>
    </div>
  );
}
