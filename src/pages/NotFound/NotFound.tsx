import { ArrowLeft, ArrowUpRight, Compass, House, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-12">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-rose-200/40 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-24 size-96 rounded-full bg-violet-200/40 blur-3xl" />

      <section className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-xl shadow-slate-200/60 md:grid-cols-2">
        <div className="flex flex-col justify-center px-7 py-12 sm:px-12 sm:py-16">
          <div className="mb-7 inline-flex w-fit items-center gap-2 rounded-full bg-rose-50 px-3.5 py-2 text-xs font-bold tracking-wide text-rose-600">
            <Sparkles size={15} />
            OOPS! WRONG TURN
          </div>

          <p className="text-7xl font-black leading-none tracking-tighter text-rose-600 sm:text-8xl">
            404
          </p>
          <h1 className="mt-5 max-w-sm text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            This page took a little detour.
          </h1>
          <p className="mt-4 max-w-md text-base leading-7 text-slate-500">
            The page you’re looking for isn’t here. It may have moved, or the
            link might be out of date.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/feed"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-rose-600 px-5 text-sm font-bold text-white shadow-lg shadow-rose-600/20 transition hover:-translate-y-0.5 hover:bg-rose-700"
            >
              <House size={17} />
              Back to eLoop
              <ArrowUpRight size={16} />
            </Link>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-200 px-5 text-sm font-bold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
            >
              <ArrowLeft size={16} />
              Go back
            </button>
          </div>

          <p className="mt-10 text-sm font-semibold text-slate-400">
            Need a hand?{" "}
            <Link to="/help" className="text-rose-600 hover:text-rose-700">
              Visit Help &amp; Support
            </Link>
          </p>
        </div>

        <div className="relative flex min-h-72 items-center justify-center overflow-hidden bg-gradient-to-br from-rose-500 via-rose-600 to-violet-700 px-8 py-12 sm:min-h-[34rem]">
          <div aria-hidden="true" className="absolute inset-0 opacity-20">
            <div className="absolute -right-16 -top-16 size-64 rounded-full border border-white" />
            <div className="absolute -right-4 -top-4 size-40 rounded-full border border-white" />
            <div className="absolute -bottom-24 -left-16 size-72 rounded-full border border-white" />
          </div>

          <div className="relative flex size-64 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-2xl shadow-rose-950/20 backdrop-blur-sm sm:size-80">
            <div className="absolute inset-5 rounded-full border border-dashed border-white/30" />
            <div className="flex size-40 items-center justify-center rounded-[2.5rem] bg-white shadow-xl shadow-rose-950/20 sm:size-48">
              <Compass
                size={104}
                strokeWidth={1.2}
                className="text-rose-600 sm:size-32"
              />
            </div>

            <span className="absolute -right-2 top-10 flex size-12 items-center justify-center rounded-2xl bg-white text-rose-600 shadow-lg sm:right-0">
              <Sparkles size={22} />
            </span>
            <span className="absolute -bottom-1 left-4 rounded-2xl border border-white/30 bg-white/15 px-4 py-2 text-sm font-extrabold tracking-widest text-white shadow-lg backdrop-blur-md">
              LOST IN SPACE
            </span>
            <span aria-hidden="true" className="absolute -left-3 top-1/3 size-3 rounded-full bg-amber-300 shadow-[0_0_20px_rgba(253,224,71,0.8)]" />
            <span aria-hidden="true" className="absolute bottom-1/4 -right-4 size-2 rounded-full bg-white" />
          </div>
        </div>
      </section>
    </main>
  );
}
