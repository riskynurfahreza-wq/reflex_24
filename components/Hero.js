import Link from "next/link";
import FadeInOnLoad from "@/components/home/FadeInOnLoad";

// The Main page's ONLY job: a first-time visitor understands what REFLEX
// is within seconds and knows their two options — try the demo, or read
// how it works. No theory (About), no stage detail (How It Works), no
// repeated CTAs. See the full-page revision brief for rationale.

const stagePreview = [
  { label: "Recognize", tone: "text-brand-600" },
  { label: "Expand Perspective", tone: "text-sky-600" },
  { label: "Flex", tone: "text-clay-600" },
  { label: "Live by Values", tone: "text-accent-600" },
];

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 pt-14 md:pt-20">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <FadeInOnLoad delay={0}>
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-accent-600">
              Metacognitive resilience trainer
            </p>
          </FadeInOnLoad>

          <FadeInOnLoad delay={70}>
            <h1 className="font-display text-4xl leading-[1.1] text-brand-900 md:text-5xl">
              Social comparison will always show up. Reflex helps you decide
              what actually deserves to guide you.
            </h1>
          </FadeInOnLoad>

          <FadeInOnLoad delay={150}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-brand-900/70">
              Reflex doesn&apos;t try to make you compare less. It helps you
              notice the trigger, examine the thought, sit with the
              discomfort, and act on what actually matters to you.
            </p>
          </FadeInOnLoad>

          <FadeInOnLoad delay={230}>
            <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-brand-900/50">
              {stagePreview.map((s, i) => (
                <span key={s.label} className="flex items-center gap-2">
                  <span className={`font-medium ${s.tone}`}>{s.label}</span>
                  {i < stagePreview.length - 1 && <span className="text-brand-900/25" aria-hidden="true">·</span>}
                </span>
              ))}
            </p>
          </FadeInOnLoad>

          <FadeInOnLoad delay={310}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/demo"
                className="rounded-full bg-brand-600 px-6 py-3 text-sm text-sand-50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700"
              >
                Try the Demo
              </Link>
              <Link
                href="/how-it-works"
                className="text-sm text-brand-900/60 underline decoration-brand-900/20 underline-offset-4 transition hover:text-brand-900 hover:decoration-brand-900/50"
              >
                See how REFLEX works →
              </Link>
            </div>
          </FadeInOnLoad>
        </div>

        {/* Subtle supporting visual only — no text, no duplicated content.
            A faint hint of the four-stage palette, nothing more. */}
        <div className="relative hidden h-72 md:block" aria-hidden="true">
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2">
            <div className="absolute left-6 top-2 h-28 w-28 rounded-full bg-brand-600/10 blur-2xl" />
            <div className="absolute right-2 top-10 h-24 w-24 rounded-full bg-sky-600/10 blur-2xl" />
            <div className="absolute bottom-6 left-2 h-28 w-28 rounded-full bg-clay-400/10 blur-2xl" />
            <div className="absolute bottom-2 right-8 h-24 w-24 rounded-full bg-accent-400/10 blur-2xl" />
            <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-900/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
