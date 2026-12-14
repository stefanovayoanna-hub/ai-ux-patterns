import React, { useEffect, useRef, useState } from "react";
import { Check, Sparkles } from "lucide-react";
import Phone from "./components/Phone.jsx";
import InPractice from "./components/InPractice.jsx";
import { RULES } from "./rules.js";

function Rule({ rule, i }) {
  return (
    <div>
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
    </div>
  );
}

// True on wide screens, where one phone stays fixed beside the rules.
function useDesktop() {
  const q = "(min-width: 1024px)";
  const [on, setOn] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const f = () => setOn(m.matches);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return on;
}

// Desktop: one phone that stays on screen while the rules scroll. On short screens it shrinks to fit.
function StickyPhone({ scene, go }) {
  const [k, setK] = useState(1);
  useEffect(() => {
    const fit = () => setK(Math.min(1, Math.max(0.6, (window.innerHeight - 130) / 760)));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return (
    <div className="sticky top-20 flex flex-col items-center">
      <div style={{ width: 380 * k, height: 760 * k }}>
        <div style={{ width: 380, transform: `scale(${k})`, transformOrigin: "top left" }}>
          <Phone scene={scene} go={go} />
        </div>
      </div>
      <p className="text-xs text-muted-foreground mt-3 text-center">Sample data. Tap around inside the phone.</p>
    </div>
  );
}

// Phones: one phone under each rule, started only when it scrolls near, so its animation plays in view.
function LazyPhone({ scene, go }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { rootMargin: "0px 0px -20% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="flex flex-col items-center min-h-[600px]">
      {seen && <Phone scene={scene} go={go} />}
      <p className="text-xs text-muted-foreground mt-3 text-center">Sample data. Tap around inside the phone.</p>
    </div>
  );
}

export default function App() {
  const desktop = useDesktop();
  const [scene, setScene] = useState(0);
  const lock = useRef(0);
  const [done, setDone] = useState([]);
  const toggle = (i) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));

  // The rule crossing the middle of the screen is the one shown in the phone.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lock.current) return;
        entries.forEach((e) => e.isIntersecting && setScene(Number(e.target.dataset.i)));
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll("[data-rule]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [desktop]);

  // Taps inside the phone and "see the rule" links scroll to that rule.
  const show = (i) => {
    const el = document.getElementById(`rule-${i + 1}`);
    if (!el) return;
    if (desktop) {
      setScene(i);
      lock.current = Date.now() + 900;
    }
    el.scrollIntoView({ behavior: "smooth", block: desktop ? "center" : "start" });
  };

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
            Eleven rules I follow when I put an AI chat inside a product. Each one has a live example from Nouri, the AI coach I designed for my nutrition app Bite &amp; Burn. Scroll through the rules and tap around in the phone. It works.
          </p>
          <p className="text-sm text-muted-foreground mt-5">
            By <a className="font-semibold text-foreground underline underline-offset-2" href="https://yoannastefanova.com">Yoanna Stefanova</a>, Senior Product Designer
          </p>
          </div>
        </header>

        <section id="rules" aria-label="The rules" className="mt-12 lg:mt-16">
          {/* where you are: a thin progress line, not tabs */}
          <div className="sticky top-0 z-20 -mx-5 px-5 py-3 bg-background/90 backdrop-blur border-b border-border/60 lg:max-w-[1076px] lg:mx-auto">
            <div className="flex items-center justify-between gap-4 text-xs">
              <span className="font-semibold text-brand-ink whitespace-nowrap">Rule {scene + 1} of {RULES.length}</span>
              <span className="truncate text-muted-foreground">{RULES[scene].title}</span>
            </div>
            <div className="mt-2 h-1 rounded-full bg-foreground/10 overflow-hidden" aria-hidden="true">
              <div className="h-full bg-brand rounded-full transition-all duration-300" style={{ width: `${((scene + 1) / RULES.length) * 100}%` }} />
            </div>
          </div>

          <div className="mt-6 lg:mt-0 grid grid-cols-1 lg:grid-cols-[minmax(0,560px)_380px] lg:justify-center gap-10 lg:gap-24">
            <ol className="min-w-0 max-w-xl list-none p-0 m-0">
              {RULES.map((r, i) => (
                <li
                  key={r.label}
                  id={`rule-${i + 1}`}
                  data-rule
                  data-i={i}
                  className="scroll-mt-24 py-10 lg:py-0 lg:min-h-[85vh] lg:flex lg:items-center border-b border-border/60 last:border-0 lg:border-0"
                >
                  <div className="w-full">
                    <Rule rule={r} i={i} />
                    {!desktop && (
                      <div className="mt-8">
                        <LazyPhone scene={i} go={show} />
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            {desktop && (
              <div className="relative">
                <StickyPhone scene={scene} go={show} />
              </div>
            )}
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
                      <button onClick={() => show(i)} className="mt-auto self-start text-xs font-semibold text-brand-ink hover:underline underline-offset-2">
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
