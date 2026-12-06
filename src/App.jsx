import React, { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import Phone from "./components/Phone.jsx";
import { RULES } from "./rules.js";

function Rule({ rule, i }) {
  return (
    <article aria-live="polite">
      <p className="text-sm font-semibold text-brand-ink">Rule {i + 1} of {RULES.length}</p>
      <h2 className="font-display text-3xl lg:text-5xl font-bold leading-tight mt-2">{rule.title}</h2>
      <div className="grid gap-3 mt-6">
        <div className="rounded-2xl bg-card border border-border p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-ink flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> The AI
          </p>
          <p className="text-[15px] mt-1.5">{rule.ai}</p>
        </div>
        <div className="rounded-2xl bg-card border border-border p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700 flex items-center gap-1">
            <Check className="w-3.5 h-3.5" aria-hidden="true" /> The person
          </p>
          <p className="text-[15px] mt-1.5">{rule.you}</p>
        </div>
      </div>
      <p className="text-[15px] text-muted-foreground mt-5 leading-relaxed">
        <b className="text-foreground">Why: </b>
        {rule.why}
      </p>
    </article>
  );
}

export default function App() {
  const [scene, setScene] = useState(0);
  const last = RULES.length - 1;
  const show = (i) => setScene(Math.min(last, Math.max(0, i)));

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-5 pt-12 pb-16 lg:pt-20">
        <header className="max-w-3xl lg:max-w-[1036px] lg:mx-auto"><div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-ink">Quick guide</p>
          <h1 className="font-display text-4xl lg:text-6xl font-bold leading-[1.05] mt-3">
            Designing an AI chat people can <span className="text-brand-ink">trust</span>
          </h1>
          <p className="text-base lg:text-lg text-muted-foreground mt-5 leading-relaxed">
            Nine rules I follow when I put an AI chat inside a product. Each one has a live example from Nouri, the AI coach I designed for my nutrition app Bite &amp; Burn. Pick a rule, then tap around in the phone. It works.
          </p>
          <p className="text-sm text-muted-foreground mt-5">
            By <a className="font-semibold text-foreground underline underline-offset-2" href="https://yoannastefanova.com">Yoanna Stefanova</a>, Senior Product Designer
          </p>
          </div>
        </header>

        <section aria-label="The nine rules" className="mt-12 lg:mt-16">
          {/* progress: nine steps, the reader picks any of them */}
          <div className="flex items-center gap-1.5 lg:max-w-[1036px] lg:mx-auto" role="tablist" aria-label="Rules">
            {RULES.map((r, i) => (
              <button
                key={r.label}
                role="tab"
                aria-selected={i === scene}
                aria-label={`Rule ${i + 1}: ${r.title}`}
                title={r.title}
                onClick={() => show(i)}
                className="group flex-1 min-w-0 pt-3 pb-1 text-left"
              >
                <span className={`block h-1.5 rounded-full transition-colors ${i === scene ? "bg-brand" : i < scene ? "bg-brand/35" : "bg-foreground/10 group-hover:bg-foreground/25"}`} />
                <span className={`hidden lg:block mt-2.5 text-xs truncate transition-colors ${i === scene ? "font-semibold text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
                  {i + 1}. {r.label}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-6 lg:mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,560px)_380px] lg:justify-center gap-10 lg:gap-24 items-center">
            <div className="min-w-0 max-w-xl">
              <Rule rule={RULES[scene]} i={scene} />
              <div className="mt-8 flex items-center gap-3">
                <button onClick={() => show(scene - 1)} disabled={scene === 0} aria-label="Previous rule" className="w-12 h-12 flex-shrink-0 rounded-full border border-border bg-card flex items-center justify-center disabled:opacity-30 hover:border-foreground/40">
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                {scene < last ? (
                  <button onClick={() => show(scene + 1)} className="h-12 pl-6 pr-5 rounded-full bg-brand text-white text-sm font-semibold flex items-center gap-1.5 hover:bg-brand-ink min-w-0">
                    <span className="truncate">Next: {RULES[scene + 1].title}</span> <ChevronRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  </button>
                ) : (
                  <a href="#checklist" className="h-12 px-6 rounded-full bg-brand text-white text-sm font-semibold flex items-center hover:bg-brand-ink">See the checklist</a>
                )}
              </div>
            </div>

            <div className="flex flex-col items-center">
              <Phone scene={scene} go={show} />
              <p className="text-xs text-muted-foreground mt-3 text-center">Sample data. Tap around inside the phone.</p>
            </div>
          </div>
        </section>

        <div className="mt-20 max-w-3xl lg:max-w-[1036px] lg:mx-auto">
            <section className="rounded-3xl bg-foreground text-white p-6 lg:p-8" aria-labelledby="checklist">
              <h2 id="checklist" className="font-display text-2xl font-bold">Before you ship an AI chat</h2>
              <p className="text-sm text-white/75 mt-1">Nine questions, one per rule.</p>
              <ol className="mt-5 space-y-3">
                {RULES.map((r, i) => (
                  <li key={r.label} className="flex gap-3 text-sm leading-relaxed">
                    <span className="w-6 h-6 flex-shrink-0 rounded-full bg-white/15 flex items-center justify-center text-xs font-semibold">{i + 1}</span>
                    <span>{r.check}</span>
                  </li>
                ))}
              </ol>
            </section>
        </div>
      </div>

      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-5 py-8 text-sm text-muted-foreground flex flex-wrap gap-x-6 gap-y-2 justify-between">
          <span>Yoanna Stefanova · yoannastefanova.com</span>
          <a className="underline underline-offset-2" href="https://github.com/stefanovayoanna-hub/ai-ux-patterns">Each change is a pull request on GitHub</a>
        </div>
      </footer>
    </div>
  );
}
