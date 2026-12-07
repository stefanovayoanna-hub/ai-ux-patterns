import React, { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import Phone from "./components/Phone.jsx";
import InPractice from "./components/InPractice.jsx";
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
  const [done, setDone] = useState([]);
  const toggle = (i) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-5 pt-12 pb-16 lg:pt-20">
        <header className="relative max-w-3xl lg:max-w-[1036px] lg:mx-auto">
<div className="max-w-3xl">
          <img
            src="/nouri/teacher.webp"
            alt="Nouri the fox in round glasses, holding a pointer like a teacher"
            className="nouri-teacher float-right ml-3 mt-6 h-36 sm:h-44 w-auto lg:float-none lg:ml-0 lg:mt-0 lg:absolute lg:right-0 lg:-bottom-6 lg:h-[290px] pointer-events-none select-none"
          />
          
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-ink">Quick guide</p>
          <h1 className="font-display text-4xl lg:text-6xl font-bold leading-[1.05] mt-3">
            Designing an AI chat people can <span className="text-brand-ink">trust</span>
          </h1>
          <p className="text-base lg:text-lg text-muted-foreground mt-5 leading-relaxed">
            Eleven rules I follow when I put an AI chat inside a product. Each one has a live example from Nouri, the AI coach I designed for my nutrition app Bite &amp; Burn. Pick a rule, then tap around in the phone. It works.
          </p>
          <p className="text-sm text-muted-foreground mt-5">
            By <a className="font-semibold text-foreground underline underline-offset-2" href="https://yoannastefanova.com">Yoanna Stefanova</a>, Senior Product Designer
          </p>
          </div>
        </header>

        <section id="rules" aria-label="The rules" className="mt-12 lg:mt-16 scroll-mt-6">
          {/* progress: one step per rule, the reader picks any of them */}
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
              <div className="mt-8 grid grid-cols-2 gap-3">
                {scene > 0 ? (
                  <button onClick={() => show(scene - 1)} className="group min-w-0 rounded-2xl border border-border bg-card px-4 py-3 text-left hover:border-foreground/40 transition-colors">
                    <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
                      <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" /> Previous
                    </span>
                    <span className="block mt-0.5 text-sm font-semibold truncate">{RULES[scene - 1].title}</span>
                  </button>
                ) : (
                  <span />
                )}
                {scene < last ? (
                  <button onClick={() => show(scene + 1)} className="group min-w-0 rounded-2xl bg-brand text-white px-4 py-3 text-right hover:bg-brand-ink transition-colors">
                    <span className="flex items-center justify-end gap-1 text-xs font-medium text-white/80">
                      Next <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="block mt-0.5 text-sm font-semibold truncate">{RULES[scene + 1].title}</span>
                  </button>
                ) : (
                  <a href="#checklist" className="min-w-0 rounded-2xl bg-brand text-white px-4 py-3 text-right hover:bg-brand-ink transition-colors">
                    <span className="flex items-center justify-end gap-1 text-xs font-medium text-white/80">
                      Next <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="block mt-0.5 text-sm font-semibold truncate">Before you ship</span>
                  </a>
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
            <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-orange-100 via-orange-50 to-white border border-orange-200/70 p-6 lg:p-10" aria-labelledby="checklist">
              <div className="flex flex-col sm:flex-row sm:items-end gap-5 justify-between">
                <div className="max-w-md">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-ink">Checklist</p>
                  <h2 id="checklist" className="font-display text-3xl lg:text-4xl font-bold leading-tight mt-2">Before you ship an AI chat</h2>
                  <p className="text-[15px] text-muted-foreground mt-2">One question per rule. Tick what your chat already does.</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-display text-3xl font-bold">{done.length}<span className="text-muted-foreground text-xl">/{RULES.length}</span></p>
                    <p className="text-xs text-muted-foreground">{done.length === RULES.length ? "Ready to ship" : "ready"}</p>
                  </div>
                  <img src={done.length === RULES.length ? "/nouri/thumbs-up.webp" : "/nouri/wave.webp"} alt="" className="h-36 lg:h-44 w-auto object-contain drop-shadow-md -mb-2" />
                </div>
              </div>
              <div className="mt-5 h-2 rounded-full bg-white/80 overflow-hidden" aria-hidden="true">
                <div className="h-full bg-brand rounded-full transition-all duration-500" style={{ width: `${(done.length / RULES.length) * 100}%` }} />
              </div>
              <ol className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {RULES.map((r, i) => {
                  const on = done.includes(i);
                  return (
                    <li key={r.label} className={`rounded-2xl border p-4 flex flex-col gap-3 transition-colors ${on ? "bg-white border-emerald-300" : "bg-white/70 border-white"}`}>
                      <label className="flex gap-3 items-start cursor-pointer">
                        <input type="checkbox" checked={on} onChange={() => toggle(i)} className="sr-only peer" />
                        <span className={`w-6 h-6 flex-shrink-0 rounded-lg border-2 flex items-center justify-center peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-ink ${on ? "bg-emerald-600 border-emerald-600 text-white" : "border-foreground/25 bg-white"}`}>
                          {on && <Check className="w-4 h-4" aria-hidden="true" />}
                        </span>
                        <span className="text-sm leading-relaxed">{r.check}</span>
                      </label>
                      <button onClick={() => { show(i); document.getElementById("rules")?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className="mt-auto self-start text-xs font-semibold text-brand-ink hover:underline underline-offset-2">
                        {i + 1}. {r.label} · see the rule
                      </button>
                    </li>
                  );
                })}
              </ol>
            </section>
        </div>

        <InPractice />
      </div>

      <footer className="border-t border-border">
        <div className="max-w-[1076px] mx-auto px-5 py-8 text-sm text-muted-foreground flex flex-wrap gap-x-6 gap-y-2 justify-between">
          <span>Yoanna Stefanova · yoannastefanova.com</span>
          <a className="underline underline-offset-2" href="https://github.com/stefanovayoanna-hub/ai-ux-patterns">Each change is a pull request on GitHub</a>
        </div>
      </footer>
    </div>
  );
}
