import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import Phone from "./components/Phone.jsx";
import { RULES } from "./rules.js";

function RuleCard({ rule, i, active, onSelect, innerRef }) {
  return (
    <div ref={innerRef} data-i={i} className="rule-slot lg:min-h-[78vh] lg:flex lg:items-center">
    <article
      aria-current={active ? "step" : undefined}
      className={`relative w-full rounded-3xl border p-6 lg:p-8 transition-all duration-300 ${
        active
          ? "bg-white border-brand/60 ring-2 ring-brand/25 shadow-ai-lg lg:opacity-100"
          : "bg-card/60 border-border lg:opacity-40 hover:lg:opacity-70"
      }`}
    >
      {active && <span aria-hidden="true" className="hidden lg:block absolute left-0 top-8 bottom-8 w-1.5 -ml-[3px] rounded-full bg-brand" />}
      <button onClick={() => onSelect(i)} className="text-left w-full" aria-label={`Show rule ${i + 1} in the phone: ${rule.title}`}>
        <p className="flex items-center gap-2 text-sm font-semibold">
          <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${active ? "bg-brand text-white" : "bg-foreground/10 text-muted-foreground"}`}>{i + 1}</span>
          <span className={active ? "text-brand-ink" : "text-muted-foreground"}>Rule {i + 1} of 9</span>
          {active && <span className="hidden lg:inline text-xs font-medium text-muted-foreground">· shown in the phone</span>}
        </p>
        <h2 className="font-display text-2xl lg:text-[28px] font-bold leading-tight mt-2">{rule.title}</h2>
      </button>
      <div className="grid sm:grid-cols-2 gap-3 mt-5">
        <div className="rounded-2xl bg-background border border-border p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-ink flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> The AI
          </p>
          <p className="text-sm mt-1.5">{rule.ai}</p>
        </div>
        <div className="rounded-2xl bg-background border border-border p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700 flex items-center gap-1">
            <Check className="w-3.5 h-3.5" aria-hidden="true" /> The person
          </p>
          <p className="text-sm mt-1.5">{rule.you}</p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
        <b className="text-foreground">Why: </b>
        {rule.why}
      </p>
    </article>
    </div>
  );
}

export default function App() {
  const [scene, setScene] = useState(0);
  const refs = useRef([]);
  const programmatic = useRef(false);

  // On wide screens the phone follows the rule in the middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (programmatic.current) return;
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setScene(+hit.target.dataset.i);
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollTo = (el) => {
    programmatic.current = true;
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => (programmatic.current = false), 900);
  };

  // A tap inside the phone moves the guide to the matching rule.
  const go = (i) => {
    setScene(i);
    if (window.matchMedia("(min-width: 1024px)").matches) scrollTo(refs.current[i]);
  };

  // A tap on a rule shows it in the phone.
  const select = (i) => {
    setScene(i);
    if (window.matchMedia("(min-width: 1024px)").matches) scrollTo(refs.current[i]);
    else scrollTo(document.getElementById("phone"));
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-5 pt-12 pb-16 lg:pt-20">
        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-ink">Quick guide</p>
          <h1 className="font-display text-4xl lg:text-6xl font-bold leading-[1.05] mt-3">
            Designing an AI chat people can <span className="text-brand-ink">trust</span>
          </h1>
          <p className="text-base lg:text-lg text-muted-foreground mt-5 leading-relaxed">
            Nine rules I follow when I put an AI chat inside a product. Each one has a live example from Nouri, the AI coach I designed for my nutrition app Bite &amp; Burn. Tap around in the phone, it works.
          </p>
          <p className="text-sm text-muted-foreground mt-5">
            By <a className="font-semibold text-foreground underline underline-offset-2" href="https://yoannastefanova.com">Yoanna Stefanova</a>, Senior Product Designer
          </p>
        </header>

        <div className="mt-12 lg:mt-16 grid lg:grid-cols-[minmax(0,1fr)_380px] gap-10 lg:gap-14 items-start">
          {/* phone: sticky on wide screens, on top on small ones */}
          <div id="phone" className="lg:order-2 lg:sticky lg:top-8 flex flex-col items-center scroll-mt-4">
            <Phone scene={scene} go={go} />
            <div className="mt-4 w-full max-w-[380px] flex items-center justify-between gap-3">
              <button onClick={() => select(Math.max(0, scene - 1))} disabled={scene === 0} aria-label="Previous rule" className="w-11 h-11 rounded-full border border-border bg-card flex items-center justify-center disabled:opacity-30 hover:border-foreground/40">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="text-center min-w-0">
                <p className="text-xs font-semibold text-brand-ink">Rule {scene + 1} of 9</p>
                <p className="text-sm font-semibold truncate">{RULES[scene].title}</p>
              </div>
              <button onClick={() => select(Math.min(RULES.length - 1, scene + 1))} disabled={scene === RULES.length - 1} aria-label="Next rule" className="w-11 h-11 rounded-full bg-brand text-white flex items-center justify-center disabled:opacity-30 hover:bg-brand-ink">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-1.5 max-w-[380px]" role="tablist" aria-label="Rules">
              {RULES.map((r, i) => (
                <button
                  key={r.label}
                  role="tab"
                  aria-selected={i === scene}
                  onClick={() => select(i)}
                  className={`h-8 px-3 rounded-full text-xs font-semibold border ${i === scene ? "bg-foreground text-white border-foreground" : "bg-card border-border text-muted-foreground hover:text-foreground"}`}
                >
                  {i + 1}. {r.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-3 text-center">Sample data. Tap the buttons, steppers and chips inside the phone.</p>
          </div>

          {/* rules */}
          <div className="lg:order-1 space-y-5 lg:space-y-0">
            {RULES.map((rule, i) => (
              <RuleCard key={rule.label} rule={rule} i={i} active={i === scene} onSelect={select} innerRef={(el) => (refs.current[i] = el)} />
            ))}

            <section className="rounded-3xl bg-foreground text-white p-6 lg:p-8 mt-10" aria-labelledby="checklist">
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
      </div>

      <footer className="border-t border-border">
        <div className="max-w-6xl mx-auto px-5 py-8 text-sm text-muted-foreground flex flex-wrap gap-x-6 gap-y-2 justify-between">
          <span>Yoanna Stefanova · yoannastefanova.com</span>
          <a className="underline underline-offset-2" href="https://github.com/stefanovayoanna-hub/ai-ux-patterns">Each change is a pull request on GitHub</a>
        </div>
      </footer>
    </div>
  );
}
