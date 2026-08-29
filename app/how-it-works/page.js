import Link from "next/link";
import Reveal from "@/components/how-it-works/Reveal";
import ResilienceBars from "@/components/how-it-works/ResilienceBars";
import ReminderPace from "@/components/how-it-works/ReminderPace";

export const metadata = {
  title: "How REFLEX works",
};

// ==========================================================================
// This is the PROCESS page (About = why, Main/Demo = where users start).
//
// Information architecture (see full-page revision brief):
//   1 Hero  2 The REFLEX process  3-6 Stage 01-04  7 Example session
//   8 Your results  9 How REFLEX supports you over time  10 CTA
//
// Only the four stages (Recognize -> Expand Perspective -> Flex -> Live by
// Values) are the sequential intervention. The example session illustrates
// that sequence once; "Your results" are parallel OUTPUTS of sessions, not
// further stages; "How REFLEX supports you over time" describes background
// SYSTEMS (adaptive engine, reminders, escalation, privacy), not a fifth
// stage. Colors: purple = Recognize, blue = Expand Perspective,
// terracotta = Flex, gold = Live by Values — reserved for stage
// identification, not reused for the supporting-systems section.
// ==========================================================================

const pathway = [
  { n: "01", label: "Recognize", tone: "brand" },
  { n: "02", label: "Expand Perspective", tone: "sky" },
  { n: "03", label: "Flex", tone: "clay" },
  { n: "04", label: "Live by Values", tone: "accent" },
];

const toneDot = {
  brand: "bg-brand-600",
  sky: "bg-sky-600",
  clay: "bg-clay-600",
  accent: "bg-accent-600",
};
const toneText = {
  brand: "text-brand-600",
  sky: "text-sky-600",
  clay: "text-clay-600",
  accent: "text-accent-600",
};
const toneBorder = {
  brand: "border-brand-600/25",
  sky: "border-sky-600/25",
  clay: "border-clay-600/25",
  accent: "border-accent-600/25",
};

const recognizeFeatures = [
  { name: "Mood check-in", desc: "Helps users notice their current emotional state." },
  { name: "Trigger detection", desc: "Helps identify what triggered the comparison." },
  { name: "Comparison radar", desc: "Helps organize recurring comparison triggers and contexts." },
];

const triggerTags = ["Achievement", "Appearance", "Lifestyle", "Relationships", "Social status"];

const missingList = ["Different circumstances", "Different timelines", "Unseen difficulties", "Curated digital content"];

const flexConcepts = [
  { name: "Acceptance", desc: "Make room for the feeling." },
  { name: "Whose standard?", desc: "Examine whether the comparison comes from your own standard or another social expectation." },
  { name: "Personal value", desc: "Consider whether the comparison reflects something personally meaningful." },
  { name: "Attainability", desc: "Consider whether the comparison represents a realistically attainable outcome." },
];

const flexOutcomes = ["Relevant for action", "Requires reconsideration", "Better disengaged from"];

const values = ["Growth", "Connection", "Creativity", "Health", "Learning"];

const resilienceIndicators = [
  { key: "awareness", label: "Trigger awareness", segments: 2 },
  { key: "perspective", label: "Perspective", segments: 2 },
  { key: "flexibility", label: "Psychological flexibility", segments: 2 },
  { key: "values", label: "Values-based action", segments: 2 },
];

function Chevron({ className = "" }) {
  return (
    <svg viewBox="0 0 12 12" className={`h-3 w-3 shrink-0 ${className}`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DownArrow({ className = "" }) {
  return (
    <p className={`text-center text-brand-900/20 ${className}`} aria-hidden="true">
      ↓
    </p>
  );
}

function MiniPathway({ steps }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5">
      {steps.map((s, i, arr) => (
        <span key={s} className="flex items-center gap-1.5">
          <span className="rounded-full bg-white/70 px-3 py-1.5 text-xs font-medium text-brand-900">{s}</span>
          {i < arr.length - 1 && <Chevron className="text-brand-900/25" />}
        </span>
      ))}
    </div>
  );
}

function StageLabel({ n, name, tone }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full font-display text-sm text-sand-50 ${
          tone === "brand" ? "bg-brand-600" : tone === "sky" ? "bg-sky-600" : tone === "clay" ? "bg-clay-600" : "bg-accent-600"
        }`}
      >
        {n}
      </span>
      <span className={`text-xs font-medium uppercase tracking-[0.2em] ${toneText[tone]}`}>{name}</span>
    </div>
  );
}

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-sand-50 font-body text-ink">
      <header className="sticky top-0 z-30 border-b border-brand-900/10 bg-sand-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 font-display text-sm text-sand-50">
              R
            </span>
            <span className="font-display text-lg tracking-tight text-brand-900">Reflex</span>
          </Link>
          <Link href="/" className="text-sm text-brand-900/60 hover:text-brand-900">
            ← Back to home
          </Link>
        </div>
      </header>

      {/* ================================================================
          1. HERO — connected pathway as the main visual anchor
         ================================================================ */}
      <section className="mx-auto max-w-4xl px-6 pb-14 pt-16 text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-brand-900/40">How REFLEX works</p>
        <h1 className="mb-4 font-display text-4xl leading-tight text-brand-900 md:text-5xl">
          From comparison to a more adaptive response.
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-brand-900/70">
          REFLEX guides users through four stages that help them recognize
          comparison, gain perspective, make room for discomfort, and
          redirect attention toward meaningful action.
        </p>

        <Reveal className="mx-auto flex max-w-xs flex-col items-center gap-0">
          {pathway.map((p, i) => (
            <div key={p.label} className="flex flex-col items-center">
              <div className="flex items-center gap-2.5 rounded-full border border-brand-900/10 bg-white/70 px-4 py-2 text-sm font-medium text-brand-900 transition-transform duration-200 hover:-translate-y-0.5">
                <span className={`h-2 w-2 rounded-full ${toneDot[p.tone]}`} aria-hidden="true" />
                {p.n} {p.label}
              </div>
              {i < pathway.length - 1 && <p className="my-1 text-brand-900/20" aria-hidden="true">↓</p>}
            </div>
          ))}
        </Reveal>
      </section>

      {/* ================================================================
          2. THE REFLEX PROCESS — short intro + four-stage preview strip
         ================================================================ */}
      <section className="mx-auto max-w-5xl px-6 pb-10">
        <p className="mb-1 text-center text-sm uppercase tracking-[0.2em] text-brand-900/40">The REFLEX process</p>
        <h2 className="mx-auto mb-8 max-w-xl text-center font-display text-2xl text-brand-900">
          Four stages for responding differently to comparison.
        </h2>
        <p className="mx-auto -mt-6 mb-8 max-w-md text-center text-sm text-brand-900/55">
          Each stage addresses a different part of the comparison experience.
        </p>

        <Reveal className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {pathway.map((p) => (
            <div key={p.label} className={`rounded-2xl border bg-white/60 px-3 py-4 text-center ${toneBorder[p.tone]}`}>
              <span className={`font-display text-xl ${toneText[p.tone]}`}>{p.n}</span>
              <p className="mt-1 text-xs font-medium text-brand-900">{p.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* ================================================================
          3. STAGE 01 — RECOGNIZE (purple)
         ================================================================ */}
      <Reveal>
        <section className="mx-auto max-w-5xl px-6 pb-16">
          <div className="rounded-[28px] border border-brand-600/15 bg-brand-100/50 p-6 transition-shadow duration-300 hover:shadow-lg hover:shadow-brand-600/5 md:p-10">
            <StageLabel n="01" name="Recognize" tone="brand" />
            <div className="grid gap-8 md:grid-cols-5">
              <div className="md:col-span-3">
                <h3 className="mb-3 font-display text-2xl leading-tight text-brand-900">
                  Notice what is happening before reacting.
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-brand-900/70">
                  Recognize activates metacognitive awareness by helping
                  users identify what happened before their emotional
                  response.
                </p>

                <div className="mb-5 flex items-center gap-1.5 text-[11px] text-brand-900/40">
                  <span>Trigger</span>
                  <Chevron className="text-brand-900/25" />
                  <span>Thought</span>
                  <Chevron className="text-brand-900/25" />
                  <span>Emotion</span>
                  <Chevron className="text-brand-900/25" />
                  <span>Response</span>
                </div>

                <div className="mb-6 grid gap-3 sm:grid-cols-3">
                  {recognizeFeatures.map((f) => (
                    <div key={f.name} className="rounded-xl bg-white/60 p-3 transition-transform duration-300 hover:-translate-y-0.5">
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-900">{f.name}</p>
                      <p className="text-[11px] leading-relaxed text-brand-900/60">{f.desc}</p>
                    </div>
                  ))}
                </div>

                <p className="text-xs leading-relaxed text-brand-900/55">
                  Contextual prompts remind users that digital content
                  represents selective and curated fragments rather than
                  complete representations of other people&apos;s lives.
                </p>
              </div>

              {/* Comparison Radar preview */}
              <div className="md:col-span-2">
                <div className="rounded-2xl border border-brand-900/10 bg-white/70 p-5 transition-transform duration-300 hover:-translate-y-1">
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-widest text-brand-900/40">Comparison radar</p>
                  <div className="space-y-2.5">
                    {triggerTags.map((t) => (
                      <div key={t} className="flex items-center justify-between text-xs text-brand-900/70">
                        <span>{t}</span>
                        <span className="h-2 w-2 rounded-full bg-brand-600/50" aria-hidden="true" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Reflective check-in — a supporting mechanism WITHIN Recognize,
                triggered by in-session context. Not a fifth stage, and
                distinct from the day/week reminder schedule further down
                the page. */}
            <div className="mt-8 border-t border-brand-900/10 pt-8">
              <p className="mb-4 text-center text-[11px] uppercase tracking-widest text-brand-900/40">
                Within a session
              </p>
              <div className="mx-auto mb-6 max-w-sm">
                <MiniPathway steps={["Passive browsing", "Sustained exposure", "Reflective check-in"]} />
              </div>

              <div className="mx-auto max-w-xs rounded-2xl border border-brand-900/10 bg-white p-4 shadow-sm transition-transform duration-500 hover:-translate-y-0.5">
                <div className="mb-2 flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-[10px] text-sand-50">
                    R
                  </span>
                  <span className="text-xs font-medium text-brand-900">REFLEX</span>
                </div>
                <p className="mb-1 text-sm font-medium text-brand-900">A moment to pause</p>
                <p className="mb-3 text-xs leading-relaxed text-brand-900/60">
                  You&apos;ve been browsing for a while. How are you feeling
                  right now?
                </p>
                <span className="inline-block rounded-full bg-brand-100 px-3 py-1.5 text-[11px] font-medium text-brand-700">
                  Take a moment to reflect
                </span>
              </div>
              <p className="mx-auto mt-4 max-w-sm text-center text-xs leading-relaxed text-brand-900/55">
                Following prolonged passive browsing, a brief check-in can
                create an opportunity to notice comparison and emotional
                responses.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ================================================================
          4. STAGE 02 — EXPAND PERSPECTIVE (blue)
         ================================================================ */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-6 pb-16">
          <div className="rounded-[28px] border border-sky-600/15 bg-sky-100/50 p-6 transition-shadow duration-300 hover:shadow-lg hover:shadow-sky-600/5 md:p-10">
            <StageLabel n="02" name="Expand Perspective" tone="sky" />
            <h3 className="mb-3 font-display text-2xl leading-tight text-brand-900">Step back from the thought.</h3>
            <p className="mb-8 max-w-2xl text-sm leading-relaxed text-brand-900/70">
              Expand Perspective, through the Thought Laboratory, helps
              users examine comparison-related thoughts without
              automatically accepting them as facts.
            </p>

            <div className="mx-auto max-w-md space-y-1 text-center">
              <p className="text-[11px] uppercase tracking-widest text-brand-900/40">Original thought</p>
              <p className="rounded-xl bg-white/60 px-4 py-2.5 text-sm text-brand-900/60">&ldquo;I&apos;m falling behind.&rdquo;</p>
              <DownArrow />
              <p className="text-[11px] uppercase tracking-widest text-brand-900/40">Step back</p>
              <p className="rounded-xl bg-white/90 px-4 py-2.5 text-sm font-medium text-brand-900 transition-transform duration-300 hover:-translate-y-0.5">
                &ldquo;I&apos;m noticing the thought that I&apos;m falling behind.&rdquo;
              </p>
              <DownArrow />
              <p className="text-[11px] uppercase tracking-widest text-sky-600">What might be missing?</p>
            </div>

            <div className="mx-auto mt-4 grid max-w-md grid-cols-2 gap-2">
              {missingList.map((m) => (
                <span key={m} className="rounded-lg bg-white/60 px-3 py-2 text-xs text-brand-900/60">
                  {m}
                </span>
              ))}
            </div>

            <p className="mx-auto mt-6 max-w-md text-center text-xs leading-relaxed text-brand-900/55">
              The goal is not forced positivity. It is to create
              psychological distance and consider additional context.
            </p>
          </div>
        </section>
      </Reveal>

      {/* ================================================================
          5. STAGE 03 — FLEX (terracotta)
         ================================================================ */}
      <Reveal>
        <section className="mx-auto max-w-5xl px-6 pb-16">
          <div className="relative overflow-hidden rounded-[28px] border border-clay-400/20 bg-clay-100/50 p-6 transition-shadow duration-300 hover:shadow-lg hover:shadow-clay-400/10 md:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-clay-400/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-clay-400/10 blur-2xl" />

            <div className="relative">
              <StageLabel n="03" name="Flex" tone="clay" />
              <h3 className="mb-3 font-display text-2xl leading-tight text-brand-900">
                Make room for discomfort without letting it decide what you do.
              </h3>
              <p className="mb-8 max-w-2xl text-sm leading-relaxed text-brand-900/70">
                Flex supports psychological flexibility by helping users
                acknowledge discomfort, examine social standards, and
                evaluate the comparison — not by getting rid of the
                feeling, but by responding to it more flexibly.
              </p>

              <div className="mb-8">
                <MiniPathway steps={["Acceptance", "Whose standard?", "Personal value", "Attainability", "Response"]} />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {flexConcepts.map((c) => (
                  <div key={c.name} className="rounded-2xl bg-white/60 p-4 transition-transform duration-300 hover:-translate-y-0.5">
                    <p className="mb-1 text-sm font-medium text-brand-900">{c.name}</p>
                    <p className="text-xs leading-relaxed text-brand-900/55">{c.desc}</p>
                  </div>
                ))}
              </div>

              <p className="mb-2 mt-6 text-[11px] font-medium uppercase tracking-widest text-brand-900/40">
                Attainability analyzer
              </p>
              <div className="flex flex-wrap gap-2">
                {flexOutcomes.map((o) => (
                  <span key={o} className="rounded-full bg-clay-600/10 px-3 py-1.5 text-xs font-medium text-clay-600">
                    {o}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ================================================================
          6. STAGE 04 — LIVE BY VALUES (gold)
         ================================================================ */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-6 pb-16">
          <div className="rounded-[28px] border border-accent-400/20 bg-accent-100/60 p-6 transition-shadow duration-300 hover:shadow-lg hover:shadow-accent-400/10 md:p-10">
            <StageLabel n="04" name="Live by Values" tone="accent" />
            <h3 className="mb-3 font-display text-2xl leading-tight text-brand-900">
              Turn what matters into one small action.
            </h3>
            <p className="mb-6 max-w-2xl text-sm leading-relaxed text-brand-900/70">
              Live by Values, through the Value-to-Action Translator,
              translates reflection into a concrete, personally meaningful
              action.
            </p>

            <div className="mb-6 flex flex-wrap gap-2">
              {values.map((v) => (
                <span key={v} className="rounded-full bg-white/70 px-3 py-1.5 text-xs font-medium text-brand-900">
                  {v}
                </span>
              ))}
            </div>

            <div className="rounded-2xl bg-white/70 p-5">
              <p className="mb-3 text-xs uppercase tracking-widest text-brand-900/40">Illustrative example</p>
              <div className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-brand-900">
                <span className="rounded-full bg-accent-100 px-3 py-1.5 text-accent-600">Growth</span>
                <Chevron className="text-brand-900/25" />
                <span className="rounded-full bg-white px-3 py-1.5">&ldquo;Study for 20 minutes.&rdquo;</span>
                <Chevron className="text-brand-900/25" />
                <span className="rounded-full bg-white px-3 py-1.5 text-brand-900/70">✓ Completed</span>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-brand-900/55">
                REFLEX doesn&apos;t prescribe this exact action — it shows
                how a value can translate into one small, controllable
                behavior, followed by a brief follow-up reflection.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ================================================================
          7. SEE IT IN ACTION — one worked example session
         ================================================================ */}
      <Reveal>
        <section className="mx-auto max-w-3xl px-6 pb-16">
          <p className="mb-1 text-center text-sm uppercase tracking-[0.2em] text-brand-900/40">See it in action</p>
          <h2 className="mb-2 text-center font-display text-2xl text-brand-900">
            One comparison. Four stages. One adaptive response.
          </h2>
          <p className="mx-auto mb-8 max-w-md text-center text-xs text-brand-900/50">
            See how one illustrative comparison can move through the REFLEX
            process — not universal or statistically dominant user data.
          </p>

          <div className="space-y-0 rounded-[28px] border border-brand-900/10 bg-white/60 p-6 md:p-8">
            <div className="pb-4">
              <p className="mb-1 text-[11px] uppercase tracking-widest text-brand-900/40">Trigger</p>
              <p className="text-sm font-medium text-brand-900">Friend&apos;s achievement</p>
            </div>
            <DownArrow />
            <div className="rounded-2xl bg-brand-100/50 p-4 my-2">
              <p className="mb-2 text-xs font-medium uppercase tracking-widest text-brand-600">01 Recognize</p>
              <p className="text-sm text-brand-900/70">Thought: &ldquo;I&apos;m falling behind.&rdquo;</p>
              <p className="text-sm text-brand-900/70">Emotion: Sad · 5/5</p>
              <p className="text-sm text-brand-900/70">Response: Compared further</p>
            </div>
            <DownArrow />
            <div className="rounded-2xl bg-sky-100/50 p-4 my-2">
              <p className="mb-2 text-xs font-medium uppercase tracking-widest text-sky-600">02 Expand Perspective</p>
              <p className="text-sm text-brand-900/70">
                Reframed thought: &ldquo;I&apos;m noticing the thought that I&apos;m falling behind.&rdquo;
              </p>
              <p className="text-sm text-brand-900/70">Considered missing: &ldquo;A different timeline.&rdquo;</p>
            </div>
            <DownArrow />
            <div className="rounded-2xl bg-clay-100/50 p-4 my-2">
              <p className="mb-2 text-xs font-medium uppercase tracking-widest text-clay-600">03 Flex</p>
              <p className="text-sm text-brand-900/70">Acceptance: Made room for the feeling.</p>
              <p className="text-sm text-brand-900/70">Whose standard: My own standard.</p>
              <p className="text-sm text-brand-900/70">Personal value: Yes.</p>
              <p className="text-sm text-brand-900/70">Attainability: Different context.</p>
            </div>
            <DownArrow />
            <div className="rounded-2xl bg-accent-100/60 p-4 mt-2">
              <p className="mb-2 text-xs font-medium uppercase tracking-widest text-accent-600">04 Live by Values</p>
              <p className="text-sm text-brand-900/70">Value: Growth</p>
              <p className="text-sm text-brand-900/70">Action: &ldquo;Study for 20 minutes.&rdquo;</p>
              <p className="text-sm text-brand-900/70">Status: ✓ Completed</p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ================================================================
          8. YOUR RESULTS — three parallel OUTPUTS, not further stages.
             No connecting arrows between the three cards.
         ================================================================ */}
      <section className="mx-auto max-w-5xl px-6 pb-10">
        <p className="mb-1 text-center text-sm uppercase tracking-[0.2em] text-brand-900/40">Your results</p>
        <h2 className="mx-auto mb-2 max-w-lg text-center font-display text-2xl text-brand-900">
          Your reflections build a clearer picture of how you respond to comparison.
        </h2>
        <p className="mx-auto mb-8 max-w-md text-center text-xs text-brand-900/50">
          These aren&apos;t extra steps. They&apos;re results from the sessions you complete.
        </p>

        <div className="grid gap-4 md:grid-cols-3">
          {/* 01 — REFLEX Journey */}
          <Reveal delay={0} className="rounded-2xl border border-brand-900/10 bg-white/70 p-5 transition-transform duration-300 hover:-translate-y-1">
            <p className="mb-1 text-xs font-medium uppercase tracking-widest text-brand-900/40">01 — REFLEX Journey</p>
            <p className="mb-4 text-xs leading-relaxed text-brand-900/55">
              See what you experienced and recorded in each session.
            </p>
            <div className="rounded-xl bg-sand-100 p-3 text-xs">
              <p className="mb-1 text-brand-900/40">Aug 29, 2026 · Friend&apos;s achievement</p>
              <p className="mb-2 text-brand-900/70">4/4 stages completed · Action ✓ Completed</p>
              <div className="mb-3 flex flex-wrap gap-1">
                {["Recognize", "Expand Perspective", "Flex", "Live by Values"].map((s) => (
                  <span key={s} className="rounded-full bg-white px-2 py-0.5 text-[10px] text-brand-900/50">
                    {s}
                  </span>
                ))}
              </div>
              <div className="space-y-1 border-t border-brand-900/10 pt-2 text-[11px] text-brand-900/60">
                <p>Trigger: Friend&apos;s achievement</p>
                <p>Thought: &ldquo;I&apos;m falling behind.&rdquo;</p>
                <p>Emotion: Sad · 5/5</p>
                <p>Response: Compared further</p>
                <p className="pt-1">Value: Growth</p>
                <p>Action: &ldquo;Study for 20 minutes.&rdquo; — ✓ Completed</p>
              </div>
            </div>
          </Reveal>

          {/* 02 — Comparison Patterns */}
          <Reveal delay={100} className="rounded-2xl border border-brand-900/10 bg-white/70 p-5 transition-transform duration-300 hover:-translate-y-1">
            <p className="mb-1 text-xs font-medium uppercase tracking-widest text-brand-900/40">02 — Comparison Patterns</p>
            <p className="mb-4 text-xs leading-relaxed text-brand-900/55">See what keeps recurring across your reflections.</p>
            <div className="rounded-xl bg-sand-100 p-3 text-xs text-brand-900/70">
              <p className="mb-0.5 text-brand-900/40">Most frequent trigger</p>
              <p className="font-medium text-brand-900">Friend&apos;s achievement</p>
              <p className="mb-2 text-[11px] text-brand-900/45">1 of 1 sessions · 100%</p>
              <p className="mb-0.5 mt-2 text-brand-900/40">Common context</p>
              <p className="font-medium text-brand-900">Passive browsing</p>
              <p className="mb-0.5 mt-2 text-brand-900/40">Common response</p>
              <p className="font-medium text-brand-900">Compared further</p>
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-brand-900/40">
              An illustrative example based on the session above.
            </p>
          </Reveal>

          {/* 03 — Resilience Profile */}
          <Reveal delay={200} className="rounded-2xl border border-brand-900/10 bg-white/70 p-5 transition-transform duration-300 hover:-translate-y-1">
            <p className="mb-1 text-xs font-medium uppercase tracking-widest text-brand-900/40">03 — Resilience Profile</p>
            <p className="mb-4 text-xs leading-relaxed text-brand-900/55">See which REFLEX skills you&apos;re practicing over time.</p>
            <div className="rounded-xl bg-sand-100 p-3">
              <ResilienceBars indicators={resilienceIndicators} />
            </div>
            <p className="mt-3 text-[10px] leading-relaxed text-brand-900/45">
              Indicators of skill development, not diagnostic scores.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          9. HOW REFLEX SUPPORTS YOU OVER TIME — four distinct supporting
             systems, kept visually and conceptually separate. None of
             these are a fifth intervention stage.
         ================================================================ */}
      <section className="mx-auto max-w-3xl px-6 pb-10">
        <p className="mb-1 text-center text-sm uppercase tracking-[0.2em] text-brand-900/40">
          Staying supported, not pressured
        </p>
        <h2 className="mx-auto mb-10 max-w-md text-center font-display text-2xl text-brand-900">
          REFLEX adapts to you — it doesn&apos;t chase you.
        </h2>

        {/* 9a. Adaptive REFLEX Engine */}
        <Reveal className="mb-8 rounded-[28px] border border-brand-900/10 bg-white/50 p-6 md:p-8">
          <h3 className="mb-2 font-display text-lg text-brand-900">Your sessions build on each other.</h3>
          <p className="mb-6 max-w-lg text-sm leading-relaxed text-brand-900/65">
            REFLEX preserves reflections over time so recurring patterns
            can inform subsequent recommendations.
          </p>

          <div className="mx-auto flex max-w-xs flex-col items-center gap-0">
            <span className="rounded-full bg-sand-100 px-3 py-1.5 text-center text-xs font-medium text-brand-900">
              Session history + recurring patterns
            </span>
            <p className="my-1 text-brand-900/20" aria-hidden="true">↓</p>
            <span className="rounded-full bg-sand-100 px-3 py-1.5 text-center text-xs font-medium text-brand-900">
              More relevant subsequent recommendations
            </span>
          </div>

          <p className="mx-auto mt-6 max-w-lg text-center text-xs leading-relaxed text-brand-900/50">
            New users begin with the complete sequence. As interaction
            history develops, subsequent exercises can become more
            targeted based on previous sessions.
          </p>
        </Reveal>

        {/* 9b. Reminders that respect your pace */}
        <Reveal className="mb-8 rounded-[28px] border border-brand-900/10 bg-white/50 p-6 md:p-8">
          <h3 className="mb-2 font-display text-lg text-brand-900">More support early on, less once a habit forms.</h3>
          <p className="mb-6 max-w-lg text-sm leading-relaxed text-brand-900/65">
            REFLEX offers more frequent guidance during the first two
            weeks, when starting a new habit is hardest. As you build a
            consistent reflection pattern, reminders become less frequent.
          </p>

          <div className="mb-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-8">
            <div className="text-center">
              <p className="text-xs font-medium text-brand-900">Week 1–2</p>
              <p className="text-[11px] text-brand-900/45">Frequent, gentle reminders</p>
            </div>
            <span className="text-brand-900/20" aria-hidden="true">
              →
            </span>
            <div className="text-center">
              <p className="text-xs font-medium text-brand-900">After a consistent pattern</p>
              <p className="text-[11px] text-brand-900/45">Fewer reminders, more autonomy</p>
            </div>
          </div>

          <ReminderPace />

          <p className="mx-auto mt-6 max-w-lg text-center text-xs leading-relaxed text-brand-900/50">
            REFLEX prioritizes meaningful engagement rather than maximizing
            app use — shorter sessions still count if they help you notice
            a trigger or reflect on a response.
          </p>
        </Reveal>

        {/* 9c. When more support may be needed */}
        <Reveal className="mb-8 rounded-[28px] border border-brand-900/10 bg-white/50 p-6 md:p-8">
          <h3 className="mb-2 font-display text-lg text-brand-900">REFLEX knows its limits.</h3>
          <p className="mb-6 max-w-lg text-sm leading-relaxed text-brand-900/65">
            If distress feels persistent or difficult to shift across
            sessions, REFLEX can surface supportive prompts and point
            toward professional mental health resources.
          </p>

          <div className="mx-auto mb-6 flex max-w-sm flex-col items-center gap-0">
            <span className="rounded-full bg-sand-100 px-3 py-1.5 text-center text-xs font-medium text-brand-900">
              Repeated or worsening distress across sessions
            </span>
            <p className="my-1 text-brand-900/20" aria-hidden="true">↓</p>
            <span className="rounded-full bg-sand-100 px-3 py-1.5 text-center text-xs font-medium text-brand-900">
              Supportive prompt
            </span>
            <p className="my-1 text-brand-900/20" aria-hidden="true">↓</p>
            <span className="rounded-full bg-sand-100 px-3 py-1.5 text-center text-xs font-medium text-brand-900">
              Pathway to professional support
            </span>
          </div>

          <p className="mx-auto max-w-lg rounded-xl bg-brand-100/60 p-4 text-center text-xs font-medium leading-relaxed text-brand-900">
            REFLEX does not diagnose or replace professional care. It is
            designed to strengthen everyday psychological skills, not to
            treat mental health conditions.
          </p>
        </Reveal>

        {/* 9d. Privacy — short text block, no separate visual */}
        <Reveal>
          <p className="mx-auto max-w-lg text-center text-xs leading-relaxed text-brand-900/55">
            <span className="font-medium text-brand-900">Your reflections stay on your device. </span>
            Session data is stored locally by default. Because
            comparison-related reflections can be sensitive, REFLEX does
            not require this data to be sent to a server.
          </p>
        </Reveal>
      </section>

      {/* ================================================================
          10. CTA — single primary action
         ================================================================ */}
      <section className="mx-auto max-w-3xl px-6 pb-20 pt-6 text-center">
        <h2 className="mb-6 font-display text-xl text-brand-900">Ready to respond differently next time?</h2>
        <Link
          href="/demo"
          className="inline-block rounded-full bg-brand-600 px-8 py-3 text-sm uppercase tracking-wide text-sand-50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700"
        >
          Try it now
        </Link>
      </section>
    </main>
  );
}
