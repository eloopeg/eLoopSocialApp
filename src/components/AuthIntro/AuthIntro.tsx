export default function AuthIntro() {
  const avatars = [
    { t: "A", c: "bg-red-100" },
    { t: "M", c: "bg-orange-100" },
    { t: "S", c: "bg-amber-100" },
    { t: "N", c: "bg-stone-200" },
  ];

  return (
    <section className="flex h-full w-full min-w-0 flex-col gap-8 px-4 py-8 text-slate-700 sm:gap-10 sm:px-8 sm:py-10 md:px-12 lg:justify-between lg:px-12 lg:py-12 xl:px-16 2xl:px-24">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-800 text-lg font-black text-white shadow-sm sm:h-11 sm:w-11 sm:text-xl">
          e
        </div>
        <span className="text-xl font-extrabold tracking-tight text-slate-800 sm:text-2xl">
          e<span className="text-red-800">Loop</span>
        </span>
      </div>

      {/* Hero */}
      <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full border border-red-800/20 bg-red-800/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-red-800 sm:px-4 sm:text-xs">
            Social + Academy
          </span>
          <h1 className="mt-5 text-3xl font-black leading-tight text-slate-800 sm:text-4xl lg:text-5xl 2xl:text-6xl">
            Learn together
            Grow <span className="text-red-800">in the loop.</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-500 sm:text-base lg:text-lg">
            eLoop brings a social community and a learning academy into one
            place. Connect with people, share your journey, and level up your
            skills every day.
          </p>
        </div>

        {/* Avatars + social proof */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <div className="flex -space-x-3">
            {avatars.map((a) => (
              <div
                key={a.t}
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-slate-700 sm:h-10 sm:w-10 sm:text-sm ${a.c}`}
              >
                {a.t}
              </div>
            ))}
            <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-white/80 text-[10px] font-bold text-red-800 sm:h-10 sm:w-10">
              +50K
            </div>
          </div>
          <p className="text-xs text-slate-500 sm:text-sm">
            Loved by{" "}
            <span className="font-semibold text-slate-700">50,000+</span>
            <br />
            learners
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid w-full grid-cols-3 gap-2 sm:gap-4">
        {[
          { n: "50K+", l: "Members" },
          { n: "300+", l: "Courses" },
          { n: "120+", l: "Mentors" },
        ].map((s) => (
          <div
            key={s.l}
            className="rounded-2xl border border-red-900/10 bg-white/70 p-3 text-center shadow-sm backdrop-blur sm:p-5"
          >
            <p className="text-xl font-extrabold  sm:text-3xl">
              {s.n}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-400 sm:text-xs">
              {s.l}
            </p>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-400">
        © 2026 eLoop. All rights reserved.
      </p>
    </section>
  );
}
