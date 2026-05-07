const SKILL_METRICS = [
  { label: 'Track Record', value: 88 },
  { label: 'Industry Experience', value: 64 },
  { label: 'Real Estate', value: 56 },
];

function SkillBar({ label, value }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-[1.2rem] text-stone-950">{label}</span>
        <span className="text-[1.1rem] text-stone-950">{value}%</span>
      </div>

      <div className="mt-3 h-[0.48rem] overflow-hidden bg-white/85">
        <div className="h-full bg-[#bc8750]" style={{ width: `${value}%` }} aria-hidden="true" />
      </div>
    </div>
  );
}

function TextInput({ name, placeholder, type = 'text', className = '' }) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      className={`h-14 w-full rounded-[0.3rem] border border-[#f0e8de] bg-white px-4 text-[1rem] text-stone-900 outline-none transition duration-300 placeholder:text-stone-500 focus:border-[#d0a471] focus:ring-2 focus:ring-[#d0a471]/20 ${className}`}
    />
  );
}

export default function TeamMemberSkillContactSection() {
  return (
    <section className="relative overflow-hidden bg-[#f6f0e8] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute right-[9%] top-1/2 hidden h-8 w-8 -translate-y-1/2 rounded-full bg-[#e6d8c7] lg:block">
        <div className="absolute inset-[0.38rem] rounded-full bg-[#bc8750]" />
      </div>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="max-w-[31rem]">
            <h2 className="text-[2.6rem] leading-[1.08] tracking-[-0.04em] text-stone-950 sm:text-[3rem]">
              Experience & Skill
            </h2>

            <p className="mt-7 text-[1.02rem] leading-9 text-stone-600">
              Our experienced team combines deep market knowledge with strong negotiation,
              legal, and customer service skills. From property tours to closing deals, we
              offer personalized support, ensuring smooth, transparent transactions.
            </p>

            <div className="mt-12 space-y-8">
              {SKILL_METRICS.map((metric) => (
                <SkillBar key={metric.label} {...metric} />
              ))}
            </div>
          </div>

          <div className="max-w-[36rem]">
            <h2 className="text-[2.9rem] leading-[1.08] tracking-[-0.04em] text-stone-950 sm:text-[3.35rem]">
              Message With Me
            </h2>

            <form className="mt-8" onSubmit={(event) => event.preventDefault()}>
              <div className="grid gap-5 sm:grid-cols-2">
                <TextInput name="fullName" placeholder="Full Name*" />
                <TextInput name="email" type="email" placeholder="Your Email*" />
              </div>

              <div className="mt-5">
                <TextInput name="phone" placeholder="Phone Number*" />
              </div>

              <div className="mt-5">
                <textarea
                  name="message"
                  placeholder="Message Here*"
                  className="min-h-[10rem] w-full rounded-[0.3rem] border border-[#f0e8de] bg-white px-4 py-4 text-[1rem] text-stone-900 outline-none transition duration-300 placeholder:text-stone-500 focus:border-[#d0a471] focus:ring-2 focus:ring-[#d0a471]/20"
                />
              </div>

              <button
                type="submit"
                className="mt-7 inline-flex min-h-[3.6rem] items-center justify-center rounded-[0.3rem] bg-[#bc8750] px-8 text-sm font-semibold uppercase tracking-[0.08em] text-white transition duration-300 hover:bg-[#a97542]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
