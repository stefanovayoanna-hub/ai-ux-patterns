import React, { useEffect, useRef, useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Phone from "./components/Phone.jsx";
import InPractice from "./components/InPractice.jsx";
import { RULES } from "./rules.js";

// Each rule plays in when its screen arrives: the text rises line by line.
const rise = {
  hidden: { opacity: 0, y: 36, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } },
};

function Rule({ rule, i }) {
  return (
    <motion.div variants={{ show: { transition: { staggerChildren: 0.09 } } }}>
      <motion.p variants={rise} className="text-sm font-semibold text-brand-ink">Rule {i + 1} of {RULES.length}</motion.p>
      <motion.h2 variants={rise} className="font-display text-3xl lg:text-5xl font-bold leading-tight mt-2">{rule.title}</motion.h2>
      <div className="grid gap-3 mt-6">
        <motion.div variants={rise} className="rounded-2xl bg-card border border-border p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-ink flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> The AI
          </p>
          <p className="text-[15px] mt-1.5">{rule.ai}</p>
        </motion.div>
        <motion.div variants={rise} className="rounded-2xl bg-card border border-border p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700 flex items-center gap-1">
            <Check className="w-3.5 h-3.5" aria-hidden="true" /> The person
          </p>
          <p className="text-[15px] mt-1.5">{rule.you}</p>
        </motion.div>
      </div>
      <motion.p variants={rise} className="text-[15px] text-muted-foreground mt-5 leading-relaxed">
        <b className="text-foreground">Why: </b>
        {rule.why}
      </motion.p>
    </motion.div>
  );
}

// The phone swings in from the side, tilting flat as it lands.
const swing = {
  hidden: { opacity: 0, x: 80, y: 30, rotateY: -28, rotateZ: 4, scale: 0.9 },
  show: { opacity: 1, x: 0, y: 0, rotateY: 0, rotateZ: 0, scale: 1, transition: { type: "spring", stiffness: 70, damping: 16, delay: 0.15 } },
};

// One phone beside (desktop) or below (phones) each rule, started only when it scrolls near, so its
// animation plays in view. On wide screens it shrinks so the whole rule fits one screen.
function LazyPhone({ scene, go }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  const [k, setK] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { rootMargin: "0px 0px 20% 0px" });
    io.observe(el);
    const fit = () => {
      const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav")) || 70;
      setK(window.innerWidth >= 1024 ? Math.min(1, Math.max(0.55, (window.innerHeight - nav - 64) / 760)) : 1);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => {
      io.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);
  return (
    <motion.div ref={ref} variants={swing} style={{ transformPerspective: 1200 }} className="flex flex-col items-center">
      {/* same size before and after it starts, so jumping to a rule lands in the right place */}
      <div style={{ width: 380 * k, height: 760 * k }} className="max-w-full">
        <div style={{ width: 380, transform: k < 1 ? `scale(${k})` : undefined, transformOrigin: "top left" }} className="max-w-[calc(100vw-40px)]">
          {seen ? <Phone scene={scene} go={go} /> : <div className="w-full h-[760px]" aria-hidden="true" />}
        </div>
      </div>
      <p className="text-xs text-muted-foreground mt-3 text-center">Sample data. Tap around inside the phone.</p>
    </motion.div>
  );
}

export default function App() {
  const [scene, setScene] = useState(0);
  const lock = useRef(0);
  const navRef = useRef(null);
  const still = useReducedMotion();

  // The tabs' height, so each rule fills exactly the screen below them.
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty("--nav", `${el.offsetHeight}px`));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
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
  }, []);

  // Taps inside the phone and "see the rule" links scroll to that rule.
  const show = (i) => {
    const el = document.getElementById(`rule-${i + 1}`);
    if (!el) return;
    setScene(i);
    lock.current = Date.now() + 900;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen snap-top">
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
          {/* tabs: show which rule is on screen; click one to jump to it */}
          <nav ref={navRef} aria-label="Rules" className="sticky top-0 z-20 -mx-5 px-5 pt-2 pb-2 bg-background/90 backdrop-blur border-b border-border/60 lg:max-w-[1076px] lg:mx-auto">
            <p className="lg:hidden text-xs pt-1 flex gap-2 min-w-0">
              <span className="font-semibold text-brand-ink whitespace-nowrap">Rule {scene + 1} of {RULES.length}</span>
              <span className="truncate text-muted-foreground">{RULES[scene].title}</span>
            </p>
            <div className="flex items-center gap-1.5">
              {RULES.map((r, i) => (
                <button
                  key={r.label}
                  aria-current={i === scene ? "step" : undefined}
                  aria-label={`Rule ${i + 1}: ${r.title}`}
                  title={r.title}
                  onClick={() => show(i)}
                  className="group flex-1 min-w-0 pt-3 pb-2 text-left"
                >
                  <span className={`block h-1.5 rounded-full transition-colors ${i === scene ? "bg-brand" : i < scene ? "bg-brand/35" : "bg-foreground/10 group-hover:bg-foreground/25"}`} />
                  <span className={`hidden lg:block mt-2.5 text-xs truncate transition-colors ${i === scene ? "font-semibold text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
                    {i + 1}. {r.label}
                  </span>
                </button>
              ))}
            </div>
          </nav>

          <ol className="mt-6 list-none p-0 m-0">
            {RULES.map((r, i) => (
              <motion.li
                key={r.label}
                id={`rule-${i + 1}`}
                data-rule
                data-i={i}
                initial={still ? false : "hidden"}
                whileInView="show"
                viewport={{ amount: 0.45 }}
                className="snap-rule py-10 border-b border-border/60 last:border-0 lg:border-0 grid grid-cols-1 lg:grid-cols-[minmax(0,560px)_380px] lg:justify-center gap-8 lg:gap-24 items-center"
              >
                <div className="min-w-0 max-w-xl">
                  <Rule rule={r} i={i} />
                </div>
                <LazyPhone scene={i} go={show} />
              </motion.li>
            ))}
          </ol>
        </section>

        <div className="snap-block mt-20 max-w-3xl lg:max-w-[1036px] lg:mx-auto">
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

        <div className="snap-block">
          <InPractice />
        </div>
      </div>

      <footer className="snap-end-block border-t border-border">
        <div className="max-w-[1076px] mx-auto px-5 py-8 text-sm text-muted-foreground flex flex-wrap gap-x-6 gap-y-2 justify-between">
          <span>Yoanna Stefanova · yoannastefanova.com</span>
          <a className="underline underline-offset-2" href="https://github.com/stefanovayoanna-hub/ai-ux-patterns">Each change is a pull request on GitHub</a>
        </div>
      </footer>
    </div>
  );
}
