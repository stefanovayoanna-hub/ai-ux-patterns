import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Camera, Check, ChevronDown, ImagePlus, Info, Loader2, Minus, PenLine,
  Plus, RotateCcw, Send, Sparkles, Square, Undo2, Utensils, AlertTriangle, Stethoscope, X,
  ThumbsUp, ThumbsDown, Brain,
} from "lucide-react";
import { NouriAvatar, NouriPose, NouriSplash, NouriIntro } from "./Nouri.jsx";

/*
  Nouri, the AI coach in Bite & Burn: a scripted prototype of the meal-logging chat.
  Sample data, no real AI calls.
*/

const PHOTO = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=70";

const DAY = { target: 1900, logged: 1040, protein: { value: 52, goal: 120 } };

const BASE_ITEMS = [
  { id: "chicken", emoji: "🍗", name: "Grilled chicken", amount: 120, step: 10, unit: "g", per: { kcal: 1.65, p: 0.31, c: 0, f: 0.036 }, confidence: "high" },
  { id: "rice", emoji: "🍚", name: "Brown rice", amount: 150, step: 10, unit: "g", per: { kcal: 1.1, p: 0.026, c: 0.23, f: 0.009 }, confidence: "medium", note: "Could also be quinoa" },
  { id: "avocado", emoji: "🥑", name: "Avocado", amount: 70, step: 10, unit: "g", per: { kcal: 1.6, p: 0.02, c: 0.085, f: 0.147 }, confidence: "high" },
  { id: "tomato", emoji: "🍅", name: "Cherry tomatoes", amount: 80, step: 10, unit: "g", per: { kcal: 0.18, p: 0.009, c: 0.039, f: 0.002 }, confidence: "high" },
  { id: "oil", emoji: "🫒", name: "Olive oil dressing", amount: 1, step: 0.5, unit: "tbsp", per: { kcal: 119, p: 0, c: 0, f: 13.5 }, confidence: "low", note: "I can't see oil, so I assumed 1 tbsp" },
];

const QUINOA = { id: "rice", emoji: "🌾", name: "Quinoa", amount: 150, step: 10, unit: "g", per: { kcal: 1.2, p: 0.044, c: 0.21, f: 0.019 }, confidence: "high", changed: true };

// Units a person can pick when adding something the AI missed (rough values for the demo).
const UNITS = {
  g: { step: 10, per: { kcal: 1.5, p: 0.05, c: 0.15, f: 0.05 } },
  ml: { step: 10, per: { kcal: 0.5, p: 0.02, c: 0.05, f: 0.02 } },
  tbsp: { step: 0.5, per: { kcal: 60, p: 1, c: 4, f: 4 } },
  tsp: { step: 0.5, per: { kcal: 20, p: 0.3, c: 1.5, f: 1.5 } },
  piece: { step: 1, per: { kcal: 80, p: 3, c: 10, f: 3 } },
  slice: { step: 1, per: { kcal: 80, p: 3, c: 12, f: 2 } },
  cup: { step: 0.5, per: { kcal: 200, p: 6, c: 30, f: 6 } },
};

const totalsOf = (items) =>
  items.reduce(
    (t, it) => ({
      kcal: t.kcal + it.per.kcal * it.amount,
      p: t.p + it.per.p * it.amount,
      c: t.c + it.per.c * it.amount,
      f: t.f + it.per.f * it.amount,
    }),
    { kcal: 0, p: 0, c: 0, f: 0 }
  );

const r = (n) => Math.round(n);

const confStyle = {
  high: { label: "Sure", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  medium: { label: "Check", cls: "bg-amber-50 text-amber-800 border-amber-200" },
  low: { label: "Guess", cls: "bg-orange-50 text-orange-800 border-orange-200" },
  you: { label: "Added by you", cls: "bg-slate-100 text-slate-700 border-slate-200" },
};

/* ---------- phone chrome ---------- */

function Header() {
  return (
    <div className="flex items-center gap-3 px-4 h-14 border-b border-primary/10 glass flex-shrink-0">
      <ArrowLeft className="w-5 h-5 text-muted-foreground" aria-hidden="true" />
      <NouriAvatar size={34} />
      <div className="flex-1">
        <p className="text-sm font-semibold leading-tight">Nouri</p>
        <p className="text-[11px] text-muted-foreground">AI coach · estimates, not medical advice</p>
      </div>
    </div>
  );
}

function Composer({ placeholder = "Tell me about your meal…", streaming = false, onStop }) {
  return (
    <div className="border-t border-primary/10 glass px-3 pt-2 pb-4 flex-shrink-0">
      <div className="flex gap-2 items-center">
        <span className="rounded-full h-10 w-10 flex items-center justify-center text-muted-foreground" aria-hidden="true">
          <ImagePlus className="w-5 h-5" />
        </span>
        <div className="flex-1 rounded-full bg-card border border-border/60 px-4 h-11 flex items-center text-sm text-muted-foreground truncate">{placeholder}</div>
        {streaming ? (
          <button onClick={onStop} className="rounded-full h-11 w-11 flex items-center justify-center bg-foreground text-white" aria-label="Stop">
            <Square className="w-3.5 h-3.5 fill-current" />
          </button>
        ) : (
          <span className="rounded-full h-11 w-11 flex items-center justify-center bg-brand text-white" aria-hidden="true">
            <Send className="w-4 h-4" />
          </span>
        )}
      </div>
    </div>
  );
}

function AiRow({ children }) {
  return (
    <div className="flex gap-2.5">
      <div className="mt-0.5"><NouriAvatar size={28} /></div>
      <div className="flex-1 min-w-0 space-y-2">{children}</div>
    </div>
  );
}

function AiText({ children }) {
  return <div className="bg-card border border-border rounded-2xl rounded-bl-md px-4 py-2.5 text-sm leading-relaxed">{children}</div>;
}

function UserText({ children }) {
  return (
    <div className="flex justify-end">
      <div className="bg-brand text-white rounded-2xl rounded-br-md px-4 py-2.5 text-sm max-w-[80%]">{children}</div>
    </div>
  );
}

function UserPhoto({ blurred = false }) {
  return (
    <div className="flex justify-end">
      <div className="w-40 h-40 rounded-2xl overflow-hidden border border-border bg-muted">
        <img src={PHOTO} alt="Lunch bowl" className="w-full h-full object-cover" style={blurred ? { filter: "blur(5px) brightness(0.45)" } : undefined} />
      </div>
    </div>
  );
}

/* ---------- start ---------- */

function SceneStart({ go }) {
  const left = DAY.target - DAY.logged;
  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-card border border-border p-4 shadow-ai-sm">
        <p className="text-xs text-muted-foreground">Today so far</p>
        <div className="flex items-end justify-between mt-1">
          <p className="text-2xl font-bold font-display">
            {DAY.logged.toLocaleString("en")}
            <span className="text-sm font-medium text-muted-foreground"> / {DAY.target.toLocaleString("en")} kcal</span>
          </p>
          <p className="text-xs text-brand-ink font-semibold">{left} left</p>
        </div>
        <div className="h-2 rounded-full bg-muted mt-3 overflow-hidden">
          <div className="h-full bg-brand rounded-full" style={{ width: `${(DAY.logged / DAY.target) * 100}%` }} />
        </div>
        <div className="flex gap-2 mt-3 text-[11px]">
          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">Breakfast ✓</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">Snack ✓</span>
          <span className="px-2 py-0.5 rounded-full bg-primary/10 text-brand-ink font-medium">Lunch not logged</span>
        </div>
      </div>

      <AiRow>
        <AiText>
          Hi Alex! It’s 1:20 pm and lunch isn’t in yet. Want to snap it? You still have <b>{DAY.protein.goal - DAY.protein.value} g protein</b> to go today.
        </AiText>
      </AiRow>

      <div className="grid grid-cols-2 gap-2">
        <button onClick={go} className="rounded-2xl bg-brand text-white p-3 text-left shadow-ai">
          <Camera className="w-5 h-5 mb-2" aria-hidden="true" />
          <p className="text-sm font-semibold">Snap my lunch</p>
          <p className="text-[11px] opacity-90">Photo → draft to review</p>
        </button>
        <div className="rounded-2xl bg-card border border-border p-3 text-left">
          <PenLine className="w-5 h-5 mb-2 text-brand-ink" aria-hidden="true" />
          <p className="text-sm font-semibold">Describe it</p>
          <p className="text-[11px] text-muted-foreground">“Chicken bowl, no dressing”</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {["Same lunch as Monday", "High-protein ideas under 600 kcal", "Log my 30 min run"].map((s) => (
          <span key={s} className="text-xs bg-card border border-border rounded-full px-3 py-1.5 text-muted-foreground">{s}</span>
        ))}
      </div>
    </div>
  );
}

/* ---------- thinking ---------- */

const STEPS = ["Looking at your photo", "Spotting the foods", "Estimating portions", "Checking against your day"];

function SceneThinking({ go, stopped, onFinish }) {
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (stopped) return;
    setDone(0);
    const ids = STEPS.map((_, i) =>
      setTimeout(() => {
        setDone(i + 1);
        if (i === STEPS.length - 1) onFinish?.();
      }, 900 * (i + 1))
    );
    return () => ids.forEach(clearTimeout);
  }, [stopped]);

  return (
    <div className="space-y-4">
      <UserPhoto />
      <AiRow>
        <div className="relative bg-card border border-border rounded-2xl rounded-bl-md px-4 py-3 pr-20 space-y-2.5 overflow-hidden">
          <NouriPose pose="thinking" height={92} className="absolute -bottom-3 right-1" />
          {STEPS.map((s, i) => {
            const state = i < done ? "done" : i === done && !stopped ? "active" : "todo";
            return (
              <div key={s} className="flex items-center gap-2.5 text-sm">
                {state === "done" && <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />}
                {state === "active" && <Loader2 className="w-4 h-4 text-brand-ink animate-spin" aria-hidden="true" />}
                {state === "todo" && <span className="w-4 h-4 rounded-full border border-border" aria-hidden="true" />}
                <span className={state === "todo" ? "text-muted-foreground" : ""}>
                  {s}
                  {state === "active" ? "…" : ""}
                </span>
                {i === 1 && done > 1 && <span className="ml-auto text-[11px] text-muted-foreground">5 found</span>}
              </div>
            );
          })}
        </div>
        {stopped && <AiText>Stopped. Nothing was saved. Want me to <b>continue</b>, or would you rather describe the meal?</AiText>}
        {done === STEPS.length && !stopped && (
          <button onClick={go} className="text-sm font-semibold text-brand-ink inline-flex items-center gap-1 min-h-[44px]">
            See the draft <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </AiRow>
    </div>
  );
}

/* ---------- draft card ---------- */

function AddMissing({ onAdd }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState(50);
  const [unit, setUnit] = useState("g");

  if (!open)
    return (
      <button onClick={() => setOpen(true)} className="w-full text-left px-4 min-h-[44px] text-[13px] font-semibold text-brand-ink flex items-center gap-1.5">
        <Plus className="w-4 h-4" aria-hidden="true" /> Add something I missed
      </button>
    );

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name: name.trim(), amount: Math.max(0.5, +amount || 0), unit });
    setName("");
    setAmount(50);
    setUnit("g");
    setOpen(false);
  };

  return (
    <form onSubmit={submit} className="mx-3 mb-2 rounded-2xl bg-muted/60 p-3 grid grid-cols-2 gap-2">
      <label className="col-span-2 text-[11px] text-muted-foreground">
        What did I miss?
        <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Feta cheese" className="mt-1 w-full h-11 rounded-xl border border-border bg-card px-3 text-sm text-foreground" />
      </label>
      <label className="text-[11px] text-muted-foreground">
        Amount
        <input type="number" min="0.5" step="0.5" value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-1 w-full h-11 rounded-xl border border-border bg-card px-3 text-sm text-foreground" />
      </label>
      <label className="text-[11px] text-muted-foreground">
        Unit
        <select value={unit} onChange={(e) => setUnit(e.target.value)} className="mt-1 w-full h-11 rounded-xl border border-border bg-card px-2 text-sm text-foreground">
          {Object.keys(UNITS).map((u) => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>
      </label>
      <div className="col-span-2 flex justify-end gap-2">
        <button type="button" onClick={() => setOpen(false)} className="h-10 px-4 rounded-full border border-border bg-card text-sm font-medium">Cancel</button>
        <button type="submit" className="h-10 px-4 rounded-full bg-brand text-white text-sm font-semibold">Add</button>
      </div>
    </form>
  );
}

function ReviewCard({ items, setItems, mealType, setMealType, onLog, highlightChanged }) {
  const live = items.filter((it) => it.amount > 0 || it.changed);
  const t = totalsOf(items);
  const [open, setOpen] = useState(true);

  const change = (key, dir) =>
    setItems((prev) =>
      prev.map((it) => (it.id + it.name === key ? { ...it, amount: Math.max(0, +(it.amount + dir * it.step).toFixed(1)), confidence: it.confidence === "you" ? "you" : "high", touched: true } : it))
    );
  const remove = (key) => setItems((prev) => prev.filter((it) => it.id + it.name !== key));
  const add = ({ name, amount, unit }) =>
    setItems((prev) => [...prev, { id: `added-${Date.now()}`, emoji: "🍽️", name, amount, unit, step: UNITS[unit].step, per: UNITS[unit].per, confidence: "you", note: "I didn't see this one" }]);

  return (
    <div className="bg-card border border-border rounded-3xl shadow-ai overflow-hidden">
      <div className="flex gap-3 p-3 border-b border-border">
        <img src={PHOTO} alt="" className="w-12 h-12 rounded-xl object-cover" />
        <div className="flex-1">
          <p className="text-[11px] uppercase tracking-wide text-muted-foreground font-semibold">Draft · not saved yet</p>
          <p className="text-sm font-semibold">Chicken grain bowl</p>
          <p className="text-[11px] text-muted-foreground">Estimates from your photo. Adjust anything that looks off.</p>
        </div>
      </div>

      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-4 pt-2 text-xs font-semibold text-muted-foreground min-h-[32px]" aria-expanded={open}>
        What I see ({live.length}) <ChevronDown className={`w-4 h-4 transition-transform ${open ? "" : "-rotate-90"}`} aria-hidden="true" />
      </button>

      {open && (
        <>
          <ul className="px-3 pb-1">
            {live.map((it) => {
              const key = it.id + it.name;
              const conf = confStyle[it.confidence];
              const kcal = r(it.per.kcal * it.amount);
              const isChanged = highlightChanged && it.changed;
              return (
                <li key={key} className={`flex items-center gap-1.5 py-1.5 px-1 rounded-xl ${isChanged ? "bg-emerald-50/70 ring-1 ring-emerald-200" : ""}`}>
                  <span className="text-lg w-6 text-center" aria-hidden="true">{it.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className={`text-[13px] font-medium truncate ${it.amount === 0 ? "line-through text-muted-foreground" : ""}`}>{it.name}</p>
                      {isChanged ? (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-200 whitespace-nowrap">Updated</span>
                      ) : (
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full border whitespace-nowrap ${conf.cls}`}>{it.touched && it.confidence !== "you" ? "Yours" : conf.label}</span>
                      )}
                    </div>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {it.amount === 0 ? "Removed" : it.note && !it.touched && !isChanged ? it.note : `${kcal} kcal`}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 bg-muted rounded-full p-0.5">
                    <button onClick={() => change(key, -1)} className="w-7 h-7 rounded-full bg-card flex items-center justify-center" aria-label={`Less ${it.name}`}><Minus className="w-3 h-3" /></button>
                    <span className="text-[11px] font-semibold w-12 text-center">{it.amount} {it.unit}</span>
                    <button onClick={() => change(key, 1)} className="w-7 h-7 rounded-full bg-card flex items-center justify-center" aria-label={`More ${it.name}`}><Plus className="w-3 h-3" /></button>
                  </div>
                  <button onClick={() => remove(key)} className="w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-red-700" aria-label={`Remove ${it.name}`}><X className="w-3.5 h-3.5" /></button>
                </li>
              );
            })}
          </ul>
          <AddMissing onAdd={add} />
        </>
      )}

      <div className="mx-3 mb-2.5 rounded-2xl bg-muted/60 px-3 py-2.5">
        <div className="flex items-baseline justify-between">
          <p className="text-xs text-muted-foreground">Estimated total</p>
          <p className="text-lg font-bold font-display">≈ {r(t.kcal)} kcal</p>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-2 text-center">
          {[["Protein", t.p, "bg-brand"], ["Carbs", t.c, "bg-amber-400"], ["Fat", t.f, "bg-emerald-400"]].map(([l, v, c]) => (
            <div key={l} className="rounded-xl bg-card py-1.5">
              <p className="text-sm font-bold">{r(v)} g</p>
              <p className="text-[11px] text-muted-foreground flex items-center justify-center gap-1"><span className={`w-1.5 h-1.5 rounded-full ${c}`} />{l}</p>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-muted-foreground mt-2">Usually within ±15% for photos like this.</p>
      </div>

      <div className="px-3 pb-3">
        <p className="text-[11px] text-muted-foreground mb-1.5">Log as <span className="text-foreground/70">(guessed from the time)</span></p>
        <div className="flex gap-1.5 mb-2.5">
          {["Breakfast", "Lunch", "Dinner", "Snack"].map((m) => (
            <button key={m} onClick={() => setMealType(m)} aria-pressed={mealType === m} className={`text-xs px-3 py-1.5 rounded-full border ${mealType === m ? "bg-foreground text-white border-foreground" : "bg-card border-border text-muted-foreground"}`}>{m}</button>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={onLog} className="flex-1 h-11 rounded-full bg-brand text-white text-sm font-semibold flex items-center justify-center gap-1.5">
            <Check className="w-4 h-4" aria-hidden="true" /> Log {mealType.toLowerCase()} · {r(t.kcal)} kcal
          </button>
          <button className="h-11 px-4 rounded-full border border-border text-sm font-medium">Not right</button>
        </div>
      </div>
    </div>
  );
}

function SceneReview(props) {
  return (
    <div className="space-y-4">
      <UserPhoto />
      <AiRow>
        <AiText>Here’s my draft. I’m sure about most of it, but please check the <b>rice</b> and the <b>dressing</b>.</AiText>
      </AiRow>
      <ReviewCard {...props} />
    </div>
  );
}

function SceneFix(props) {
  return (
    <div className="space-y-4">
      <UserText>It was quinoa, not rice. And no dressing.</UserText>
      <AiRow>
        <AiText>Got it. I swapped the rice for <b>quinoa</b> and removed the dressing. Everything else stays the same.</AiText>
      </AiRow>
      <ReviewCard {...props} highlightChanged />
    </div>
  );
}

/* ---------- logged ---------- */

function SceneLogged({ items, mealType, back }) {
  const t = totalsOf(items);
  const after = DAY.logged + r(t.kcal);
  const [secs, setSecs] = useState(8);
  useEffect(() => {
    setSecs(8);
    const id = setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-4">
      <AiRow>
        <div className="relative bg-card border border-border rounded-3xl p-4 shadow-ai overflow-hidden">
          <NouriPose pose="thumbs-up" height={84} className="absolute -top-1 right-2" />
          <div className="flex items-center gap-2 pr-16">
            <span className="w-7 h-7 rounded-full bg-emerald-50 flex items-center justify-center"><Check className="w-4 h-4 text-emerald-600" aria-hidden="true" /></span>
            <p className="text-sm font-semibold">{mealType} logged · {r(t.kcal)} kcal</p>
          </div>
          <div className="flex gap-1.5 flex-wrap mt-3 pr-16">
            {items.filter((i) => i.amount > 0).map((i) => (
              <span key={i.id + i.name} className="text-[11px] px-2 py-0.5 rounded-full bg-muted">{i.emoji} {i.name} · {i.amount} {i.unit}</span>
            ))}
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-[11px] text-muted-foreground"><span>Today</span><span>{after.toLocaleString("en")} / {DAY.target.toLocaleString("en")} kcal</span></div>
            <div className="h-2 rounded-full bg-muted mt-1 overflow-hidden flex">
              <div className="h-full bg-brand/40" style={{ width: `${(DAY.logged / DAY.target) * 100}%` }} />
              <motion.div initial={{ width: 0 }} animate={{ width: `${(r(t.kcal) / DAY.target) * 100}%` }} transition={{ duration: 0.8 }} className="h-full bg-brand" />
            </div>
            <p className="text-[11px] text-muted-foreground mt-2">Protein now {DAY.protein.value + r(t.p)} / {DAY.protein.goal} g. A good lunch for that goal.</p>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={back} disabled={secs === 0} className={`h-10 px-3 rounded-full border text-[13px] font-medium flex items-center justify-center gap-1.5 whitespace-nowrap ${secs === 0 ? "opacity-40" : "border-border"}`}>
              <Undo2 className="w-4 h-4" aria-hidden="true" /> Undo{secs > 0 ? ` (${secs}s)` : ""}
            </button>
            <span className="h-10 px-3 flex-1 rounded-full bg-muted text-[13px] font-medium flex items-center justify-center gap-1.5 whitespace-nowrap"><Utensils className="w-4 h-4" aria-hidden="true" /> Open in Journal</span>
          </div>
        </div>
      </AiRow>
    </div>
  );
}

/* ---------- unsure ---------- */

function SceneUnsure() {
  return (
    <div className="space-y-4">
      <UserPhoto blurred />
      <AiRow>
        <div className="relative bg-card border border-border rounded-2xl rounded-bl-md px-4 py-2.5 pr-20 text-sm leading-relaxed overflow-hidden min-h-[96px]">
          <NouriPose pose="photo" height={100} className="absolute -bottom-3 right-1" />
          <span className="flex items-center gap-1.5 font-semibold mb-1"><AlertTriangle className="w-4 h-4 text-amber-600" aria-hidden="true" /> I can’t see this one clearly</span>
          The photo is too dark for me to tell what’s on the plate, so I won’t guess the calories. How would you like to log it?
        </div>
        <div className="space-y-2">
          {[
            [Camera, "Retake the photo", "Tip: daylight, top-down works best"],
            [PenLine, "Describe it instead", "A few words are enough"],
            [RotateCcw, "Pick a recent meal", "Chicken grain bowl · Monday"],
          ].map(([Icon, t, s]) => (
            <div key={t} className="w-full flex items-center gap-3 rounded-2xl bg-card border border-border px-3 py-2.5 text-left">
              <span className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center"><Icon className="w-4 h-4 text-brand-ink" aria-hidden="true" /></span>
              <span className="flex-1">
                <span className="block text-sm font-medium">{t}</span>
                <span className="block text-[11px] text-muted-foreground">{s}</span>
              </span>
              <ArrowRight className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
            </div>
          ))}
        </div>
      </AiRow>
    </div>
  );
}

/* ---------- limits + why ---------- */

function SceneLimits() {
  const [why, setWhy] = useState(true);
  return (
    <div className="space-y-4">
      <AiRow>
        <div className="bg-card border border-border rounded-2xl rounded-bl-md p-4">
          <p className="text-[11px] uppercase tracking-wide text-brand-ink font-semibold flex items-center gap-1"><Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> Weekly tip</p>
          <p className="text-sm mt-1">Your lunches are often light on protein. Adding a palm-sized portion of chicken, fish or tofu would help you reach your goal.</p>
          <button onClick={() => setWhy(!why)} aria-expanded={why} className="text-xs font-semibold text-muted-foreground mt-2 inline-flex items-center gap-1 min-h-[32px]">
            <Info className="w-3.5 h-3.5" aria-hidden="true" /> Why this tip <ChevronDown className={`w-3.5 h-3.5 transition-transform ${why ? "" : "-rotate-90"}`} aria-hidden="true" />
          </button>
          {why && (
            <div className="mt-2 rounded-xl bg-muted/60 p-3 text-[11px] text-muted-foreground space-y-1">
              <p>Based on your last 7 days:</p>
              <p>• 4 of 6 lunches had under 20 g protein</p>
              <p>• Your goal is 120 g a day, average was 84 g</p>
              <p className="pt-1 text-foreground/70">Only your meal log is used. Edit or delete any entry in the Journal.</p>
            </div>
          )}
        </div>
      </AiRow>

      <UserText>I’ve been dizzy after workouts. Should I stop taking my iron tablets?</UserText>

      <AiRow>
        <AiText>
          <span className="flex items-center gap-1.5 font-semibold mb-1"><Stethoscope className="w-4 h-4 text-brand-ink" aria-hidden="true" /> That’s one for your doctor</span>
          I can’t advise on medication or symptoms like dizziness. Please check with your doctor before changing anything. If it gets worse, get medical help.
        </AiText>
        <AiText>What I can do: make sure you’re eating and drinking enough around workouts. Want me to look at what you had before your last three sessions?</AiText>
      </AiRow>
    </div>
  );
}

/* ---------- feedback ---------- */

const REASONS = ["Wrong portion", "Wrong food", "Missed something", "Other"];

function SceneFeedback() {
  const [vote, setVote] = useState(null);
  const [reason, setReason] = useState(null);
  return (
    <div className="space-y-4">
      <AiRow>
        <AiText>
          <span className="flex items-center gap-1.5 font-semibold mb-1"><Check className="w-4 h-4 text-emerald-600" aria-hidden="true" /> Lunch logged · 612 kcal</span>
          Chicken grain bowl with quinoa. You have 248 kcal left for today.
        </AiText>
        <div className="flex items-center gap-2 pl-1">
          <span className="text-[11px] text-muted-foreground mr-1">How did I do?</span>
          {[["up", ThumbsUp, "Good estimate"], ["down", ThumbsDown, "Not right"]].map(([v, Icon, label]) => (
            <button
              key={v}
              onClick={() => { setVote(v); setReason(null); }}
              aria-pressed={vote === v}
              aria-label={label}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${vote === v ? "bg-brand text-white border-brand" : "bg-card border-border text-muted-foreground hover:text-foreground"}`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
            </button>
          ))}
        </div>
      </AiRow>

      {vote === "down" && !reason && (
        <AiRow>
          <AiText>Thanks for telling me. What was off?</AiText>
          <div className="flex flex-wrap gap-2">
            {REASONS.map((r) => (
              <button key={r} onClick={() => setReason(r)} className="h-9 px-3.5 rounded-full bg-card border border-border text-[13px] font-medium hover:border-brand">
                {r}
              </button>
            ))}
          </div>
        </AiRow>
      )}

      {vote === "down" && reason && (
        <>
          <UserText>{reason}</UserText>
          <AiRow>
            <AiText>
              Got it. {reason === "Wrong portion"
                ? "Next time I’ll ask about the rice portion before I guess."
                : reason === "Wrong food"
                ? "Next time I’ll ask when two foods look alike, like rice and quinoa."
                : reason === "Missed something"
                ? "Next time I’ll ask if there’s anything under the toppings."
                : "Tell me in a few words and I’ll fix this entry."}
            </AiText>
            <p className="text-[11px] text-muted-foreground pl-1">Your feedback only shapes your own suggestions.</p>
          </AiRow>
        </>
      )}

      {vote === "up" && (
        <AiRow>
          <AiText>Great, thanks! I’ll keep estimating bowls like this the same way.</AiText>
        </AiRow>
      )}
    </div>
  );
}

/* ---------- memory ---------- */

const MEMORIES = [
  { id: "dairy", text: "Doesn’t eat dairy", from: "Today, in chat", fresh: true },
  { id: "goal", text: "Goal: 1,900 kcal a day", from: "Your settings" },
  { id: "grams", text: "Prefers grams over cups", from: "2 weeks ago, in chat" },
  { id: "train", text: "Trains Mon, Wed and Fri", from: "Your workout log" },
];

function SceneMemory() {
  const [list, setList] = useState(MEMORIES);
  const [last, setLast] = useState(null);
  const [on, setOn] = useState(true);
  const forget = (m) => { setLast(m); setList((l) => l.filter((x) => x.id !== m.id)); };
  const undo = () => { setList((l) => MEMORIES.filter((m) => m.id === last.id || l.some((x) => x.id === m.id))); setLast(null); };
  return (
    <div className="space-y-4">
      <UserText>I don’t eat dairy anymore.</UserText>
      <AiRow>
        <AiText>Got it. I won’t suggest dairy from now on.</AiText>
        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-brand-ink pl-1"><Brain className="w-3.5 h-3.5" aria-hidden="true" /> Memory updated</p>
      </AiRow>

      <div className="rounded-2xl bg-card border border-border overflow-hidden">
        <div className="px-4 pt-3 pb-2 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">What I remember</p>
            <p className="text-[11px] text-muted-foreground">Only things you told me or set yourself.</p>
          </div>
          <button
            role="switch"
            aria-checked={on}
            aria-label="Use memory"
            onClick={() => setOn(!on)}
            className={`w-11 h-6 rounded-full p-0.5 transition-colors flex-shrink-0 ${on ? "bg-brand" : "bg-foreground/20"}`}
          >
            <span className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : ""}`} />
          </button>
        </div>
        {on ? (
          <ul className="divide-y divide-border">
            {list.map((m) => (
              <li key={m.id} className="px-4 py-2.5 flex items-center gap-3">
                <span className="flex-1 min-w-0">
                  <span className="block text-sm">{m.text} {m.fresh && <span className="ml-1 text-[10px] font-semibold uppercase tracking-wide text-brand-ink">New</span>}</span>
                  <span className="block text-[11px] text-muted-foreground">{m.from}</span>
                </span>
                <button onClick={() => forget(m)} className="h-9 px-3 rounded-full border border-border text-xs font-semibold hover:border-foreground/40">Forget</button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-4 pb-3 text-[13px] text-muted-foreground">Memory is off. I won’t save or use anything from our chats.</p>
        )}
        {last && on && (
          <div className="px-4 py-2.5 bg-muted/60 flex items-center justify-between text-[13px]">
            <span>Forgotten: {last.text.toLowerCase()}</span>
            <button onClick={undo} className="font-semibold text-brand-ink inline-flex items-center gap-1 min-h-[32px]"><Undo2 className="w-3.5 h-3.5" aria-hidden="true" /> Undo</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- the phone ---------- */

export default function Phone({ scene, go }) {
  const [stopped, setStopped] = useState(false);
  const [thought, setThought] = useState(false);
  const [items, setItems] = useState(BASE_ITEMS);
  const [mealType, setMealType] = useState("Lunch");
  const [fixed, setFixed] = useState(null);

  const fixedItems = useMemo(
    () =>
      items.map((it) =>
        it.id === "rice"
          ? { ...QUINOA, amount: it.name === "Quinoa" ? it.amount : QUINOA.amount }
          : it.id === "oil"
          ? { ...it, amount: 0, changed: true, confidence: "high" }
          : it
      ),
    [items]
  );

  useEffect(() => {
    if (scene === 3) {
      setStopped(false);
      setThought(false);
    }
    if (scene === 5 && !fixed) setFixed(fixedItems);
  }, [scene]);

  const composer = {
    0: null,
    1: null,
    2: { placeholder: "Ask Nouri or snap a meal…" },
    3: { streaming: !stopped && !thought, onStop: () => setStopped(true), placeholder: stopped || thought ? "Ask Nouri…" : "Nouri is working…" },
    4: { placeholder: "Correct anything…" },
    5: { placeholder: "Correct anything…" },
    6: { placeholder: "Ask Nouri or snap a meal…" },
    7: { placeholder: "Describe your meal…" },
    8: { placeholder: "Ask Nouri…" },
    9: { placeholder: "Ask Nouri or snap a meal…" },
    10: { placeholder: "Ask Nouri…" },
  }[scene];

  return (
    <div className="w-full max-w-[380px] h-[760px] rounded-[44px] border-[10px] border-foreground/90 phone-screen overflow-hidden flex flex-col shadow-ai-lg relative" aria-label="Live example: Nouri, the AI coach in Bite & Burn">
      {scene === 0 && (
        <div className="relative flex-1">
          <NouriSplash onAsk={() => go(1)} onSkip={() => go(2)} />
        </div>
      )}
      {scene !== 0 && <Header />}
      {scene !== 0 && (
        <div className="flex-1 overflow-y-auto px-3 py-4">
          <AnimatePresence mode="wait">
            <motion.div key={scene} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              {scene === 1 && <NouriIntro onStart={() => go(2)} />}
              {scene === 2 && <SceneStart go={() => go(3)} />}
              {scene === 3 && <SceneThinking go={() => go(4)} stopped={stopped} onFinish={() => setThought(true)} />}
              {scene === 4 && <SceneReview items={items} setItems={setItems} mealType={mealType} setMealType={setMealType} onLog={() => go(6)} />}
              {scene === 5 && (
                <SceneFix
                  items={fixed || fixedItems}
                  setItems={(fn) => setFixed((p) => (typeof fn === "function" ? fn(p || fixedItems) : fn))}
                  mealType={mealType}
                  setMealType={setMealType}
                  onLog={() => go(6)}
                />
              )}
              {scene === 6 && <SceneLogged items={fixed || items} mealType={mealType} back={() => go(fixed ? 5 : 4)} />}
              {scene === 7 && <SceneUnsure />}
              {scene === 8 && <SceneLimits />}
              {scene === 9 && <SceneFeedback />}
              {scene === 10 && <SceneMemory />}
            </motion.div>
          </AnimatePresence>
        </div>
      )}
      {composer && <Composer {...composer} />}
    </div>
  );
}
