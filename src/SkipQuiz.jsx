import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Clock, Dumbbell, Footprints, Moon, Repeat, Sun, Utensils, Users, X } from "lucide-react";
import { NouriAvatar } from "./components/Nouri.jsx";

/*
  "Skip the quiz": the second guide. Why long onboarding quizzes fail, and how Nouri
  could adapt to the moment instead. Concept screens with sample data.
*/

/* ---------- small building blocks ---------- */

function MiniPhone({ children, label }) {
  return (
    <div className="w-full max-w-[300px] mx-auto rounded-[36px] border-[8px] border-foreground/90 phone-screen overflow-hidden shadow-ai-lg" aria-label={label}>
      <div className="flex items-center gap-2 px-4 pt-4 pb-2">
        <NouriAvatar size={26} />
        <p className="text-sm font-semibold">Nouri</p>
      </div>
      <div className="px-3 pb-4 flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function Why({ children, light }) {
  return <p className={`text-[11px] leading-relaxed ${light ? "text-white/85" : "text-muted-foreground"}`}>Why: {children}</p>;
}

/* ---------- 1. the long quiz ---------- */

function LongQuiz() {
  const answers = ["Less than 50 g", "50 to 100 g", "More than 100 g", "I have no idea"];
  return (
    <div className="w-full max-w-[300px] mx-auto rounded-[36px] border-[8px] border-foreground/90 phone-screen overflow-hidden shadow-ai-lg" aria-label="Example of a long onboarding quiz">
      <div className="px-4 pt-5 pb-5">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Question 12 of 15</span>
          <span>Skip not available</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-border overflow-hidden">
          <div className="h-full w-[80%] rounded-full bg-foreground/40" />
        </div>
        <p className="font-display text-lg font-bold leading-snug mt-5">How many grams of protein do you eat a day?</p>
        <div className="mt-4 flex flex-col gap-2">
          {answers.map((a, i) => (
            <span key={a} className={`rounded-2xl border px-3 py-2.5 text-sm ${i === 3 ? "border-brand bg-brand/5 font-semibold text-brand-ink" : "bg-white"}`}>{a}</span>
          ))}
        </div>
        <span className="mt-5 h-10 rounded-full bg-foreground/15 text-foreground/50 text-sm font-semibold flex items-center justify-center">Continue</span>
      </div>
    </div>
  );
}

/* ---------- 2. same person, four moments ---------- */

const MOMENTS = [
  {
    id: "mon",
    chip: "Monday 7:40",
    icon: Sun,
    context: "Weekday morning · nothing logged yet",
    cards: [
      { brand: true, icon: Repeat, title: "One of your usual breakfasts?", text: "Overnight oats with berries · 380 kcal", cta: "Use it", why: "you had it on 8 of your last 10 weekday mornings." },
      { icon: Dumbbell, title: "20 minutes before work", text: "A short full-body session you can do at home.", cta: "Start", why: "on weekdays you train before 9, and you have a meeting at 9:30." },
    ],
  },
  {
    id: "wed",
    chip: "Wednesday 13:10",
    icon: Dumbbell,
    context: "Just logged 45 minutes of strength",
    cards: [
      { brand: true, icon: Utensils, title: "Nice session. Lunch with protein?", text: "Chicken bowl or lentil salad, around 35 g protein.", cta: "Show options", why: "you finished a strength workout 10 minutes ago." },
      { icon: Footprints, title: "Skip the evening walk today", text: "Your body did enough. Rest counts too.", cta: "OK", why: "you already trained today." },
    ],
  },
  {
    id: "thu",
    chip: "Thursday 22:30",
    icon: Moon,
    context: "Late evening · dinner not logged",
    cards: [
      { brand: true, icon: Moon, title: "Late dinner? Keep it light", text: "Three ideas under 400 kcal, ready in 10 minutes.", cta: "See ideas", why: "it is late and dinner is not in yet." },
      { icon: Clock, title: "Tomorrow is a rest day", text: "No workout planned. Sleep in if you can.", cta: "Got it", why: "you trained three days in a row." },
    ],
  },
  {
    id: "sat",
    chip: "Saturday 10:00",
    icon: Users,
    context: "Weekend · more free time",
    cards: [
      { brand: true, icon: Dumbbell, title: "Time for a longer workout?", text: "50 minutes, mixed strength and cardio.", cta: "Start", why: "on weekends you usually train longer." },
      { icon: Utensils, title: "Brunch with friends?", text: "Enjoy it. Snap a photo later and Nouri drafts it.", cta: "Remind me", why: "Saturday late mornings often mean eating out." },
    ],
  },
];

function MomentCard({ card }) {
  const Icon = card.icon;
  return (
    <div className={`rounded-3xl p-4 flex flex-col gap-1.5 ${card.brand ? "bg-brand text-white" : "bg-white border border-border"}`}>
      <p className={`text-sm font-semibold flex items-center gap-1.5 ${card.brand ? "" : "text-foreground"}`}>
        <Icon className="w-4 h-4" aria-hidden="true" /> {card.title}
      </p>
      <p className={`text-[13px] leading-relaxed ${card.brand ? "text-white" : "text-muted-foreground"}`}>{card.text}</p>
      <Why light={card.brand}>{card.why}</Why>
      <span className={`mt-1 h-9 rounded-full text-sm font-semibold flex items-center justify-center ${card.brand ? "bg-white text-brand-ink" : "bg-brand/10 text-brand-ink"}`}>{card.cta}</span>
    </div>
  );
}

function Moments() {
  const [active, setActive] = useState(0);
  const m = MOMENTS[active];
  return (
    <div className="mt-6">
        <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Pick a moment">
          {MOMENTS.map((x, i) => {
            const Icon = x.icon;
            const on = i === active;
            return (
              <button
                key={x.id}
                role="tab"
                aria-selected={on}
                onClick={() => setActive(i)}
                className={`h-10 px-4 rounded-full text-sm font-semibold flex items-center gap-2 border transition-colors ${on ? "bg-foreground text-white border-foreground" : "bg-white border-border hover:border-foreground/40"}`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" /> {x.chip}
              </button>
            );
          })}
        </div>
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,440px)_300px] lg:justify-center gap-8 lg:gap-16 items-center">
      <div>
        <p className="text-[15px] text-muted-foreground leading-relaxed">
          The same person opens Nouri four times. Nouri knows nothing about their age, job or answers to a quiz. It only looks at the time, the day and what they logged before. That is enough to show something useful every time.
        </p>
        <p className="text-[15px] text-muted-foreground mt-3 leading-relaxed">
          Every card says why it is there, so the person can tell when Nouri got it wrong.
        </p>
      </div>
      <MiniPhone label={`Nouri home screen on ${m.chip}`}>
        <p className="text-[11px] text-muted-foreground px-1">{m.chip} · {m.context}</p>
        <AnimatePresence mode="wait">
          <motion.div key={m.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }} className="flex flex-col gap-2.5">
            {m.cards.map((c) => (
              <MomentCard key={c.title} card={c} />
            ))}
          </motion.div>
        </AnimatePresence>
      </MiniPhone>
    </div>
    </div>
  );
}

/* ---------- 3. five things to do instead ---------- */

function ThreeQuestions() {
  const goals = ["Eat better", "Lose weight", "Get stronger", "Not sure yet"];
  return (
    <div className="rounded-3xl bg-white border border-border p-4">
      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
        <span>1 of 3</span>
        <span className="font-semibold text-brand-ink">Skip</span>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1" aria-hidden="true">
        <span className="h-1 rounded-full bg-brand" />
        <span className="h-1 rounded-full bg-border" />
        <span className="h-1 rounded-full bg-border" />
      </div>
      <p className="font-semibold mt-3">What brings you here?</p>
      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
        {goals.map((g, i) => (
          <span key={g} className={`rounded-xl border px-2.5 py-2 text-[13px] ${i === 0 ? "border-brand bg-brand/5 font-semibold text-brand-ink" : "bg-white"}`}>{g}</span>
        ))}
      </div>
      <p className="text-[11px] text-muted-foreground mt-3">Next: where you train, and how much time you have today. Then your first plan.</p>
    </div>
  );
}

function AskLater() {
  const foods = ["Nothing", "Meat", "Fish", "Dairy", "Gluten"];
  return (
    <div className="rounded-3xl bg-white border border-border p-4 flex flex-col gap-2.5">
      <p className="text-sm font-semibold flex items-center gap-1.5"><Utensils className="w-4 h-4 text-brand-ink" aria-hidden="true" /> Your first dinner idea is ready</p>
      <p className="text-[13px] text-muted-foreground">Before I show it: any foods you skip?</p>
      <div className="flex flex-wrap gap-1.5">
        {foods.map((f, i) => (
          <span key={f} className={`rounded-full border px-3 py-1.5 text-xs font-medium ${i === 2 ? "border-brand bg-brand/5 text-brand-ink" : "bg-white"}`}>{f}</span>
        ))}
      </div>
      <p className="text-xs font-semibold text-muted-foreground">Ask me later</p>
    </div>
  );
}

function DailyCheckIn() {
  const moods = [["😴", "Tired"], ["🙂", "Fine"], ["💪", "Strong"]];
  return (
    <div className="flex flex-col gap-2.5">
      <div className="rounded-3xl bg-white border border-border p-4">
        <p className="text-sm font-semibold">How do you feel today?</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {moods.map(([e, l], i) => (
            <span key={l} className={`rounded-2xl border py-2 flex flex-col items-center gap-0.5 ${i === 0 ? "border-brand bg-brand/5" : "bg-white"}`}>
              <span className="text-xl" aria-hidden="true">{e}</span>
              <span className={`text-[11px] font-medium ${i === 0 ? "text-brand-ink" : "text-muted-foreground"}`}>{l}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="rounded-3xl bg-brand text-white p-4">
        <p className="text-sm font-semibold">Easy day, then</p>
        <p className="text-[13px] mt-1 leading-relaxed">A 25-minute walk instead of today’s intervals. The intervals move to Friday.</p>
      </div>
    </div>
  );
}

function CommonStart() {
  return (
    <div className="rounded-3xl bg-white border border-border p-4 flex flex-col gap-2.5">
      <p className="text-[11px] text-muted-foreground flex items-center gap-1.5"><Users className="w-3.5 h-3.5" aria-hidden="true" /> A common start for “Get stronger”</p>
      {[["Mon", "Full body · 30 min"], ["Wed", "Full body · 30 min"], ["Fri", "Full body · 30 min"]].map(([d, w]) => (
        <div key={d} className="flex items-center gap-3 rounded-2xl bg-muted px-3 py-2">
          <span className="w-9 text-xs font-semibold">{d}</span>
          <span className="text-[13px]">{w}</span>
        </div>
      ))}
      <p className="text-[11px] text-muted-foreground leading-relaxed">Most beginners start here. It changes as Nouri learns what works for you.</p>
    </div>
  );
}

function SayNo() {
  return (
    <div className="rounded-3xl bg-brand text-white p-4 flex flex-col gap-1.5">
      <p className="text-sm font-semibold">Evening stretch, 10 minutes?</p>
      <Why light>you usually stretch after a long day at the desk.</Why>
      <div className="mt-1.5 grid grid-cols-2 gap-2">
        <span className="h-9 rounded-full bg-white text-brand-ink text-sm font-semibold flex items-center justify-center">Start</span>
        <span className="h-9 rounded-full border border-white/60 text-white text-sm font-semibold flex items-center justify-center gap-1"><X className="w-3.5 h-3.5" aria-hidden="true" /> Not today</span>
      </div>
      <p className="text-[11px] text-white/85 mt-1">Three “Not today” in a row and Nouri stops asking for a week.</p>
    </div>
  );
}

const PATTERNS = [
  {
    title: "Ask three things, then show the plan",
    text: "Ask only what you need for the first useful screen: the goal, where they train and how much time they have. Always offer “Not sure” and “Skip”. The first workout should be one minute away, not fifteen screens away.",
    example: <ThreeQuestions />,
  },
  {
    title: "Ask when it matters",
    text: "A question makes sense at the moment it changes something. Ask about food before the first meal idea, and about gym machines before the first gym session. People answer better because they see why you ask.",
    example: <AskLater />,
  },
  {
    title: "One tap a day beats a long profile",
    text: "A tired person and a rested person need different workouts, even if their profile is the same. One quick check-in tells the app who they are today, which no quiz from last month can do.",
    example: <DailyCheckIn />,
  },
  {
    title: "Start from what people like them do",
    text: "You don’t need a person’s history to make a good first plan. You can start from what works for most people with the same goal, say so, and let the plan change as the app learns.",
    example: <CommonStart />,
  },
  {
    title: "Show why, and make “no” easy",
    text: "Guessing from context will sometimes be wrong. That’s fine if every suggestion says why it is there and “Not today” is one tap away. The person stays in charge, and the app learns from the no.",
    example: <SayNo />,
  },
];

/* ---------- 4. checklist ---------- */

const CHECKS = [
  "Do I need this answer for the first useful screen?",
  "Can a new user answer it right now, without looking anything up?",
  "Could the app learn it later from what the person does?",
  "Will the answer still be true next week, or tomorrow at 10 p.m.?",
];

function Checklist() {
  const [done, setDone] = useState([]);
  const toggle = (i) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  return (
    <section className="mt-20 rounded-[32px] bg-gradient-to-br from-orange-100 via-orange-50 to-white border border-orange-200/70 p-6 lg:p-10" aria-labelledby="checklist">
      <div className="flex flex-col sm:flex-row sm:items-end gap-5 justify-between">
        <div className="max-w-lg">
          <h2 id="checklist" className="font-display text-3xl lg:text-4xl font-bold leading-tight">Before you add a question to onboarding</h2>
          <p className="text-[15px] text-muted-foreground mt-2">Tick what is true for your question. If you can’t tick the first two, move it out of onboarding.</p>
        </div>
        <img src={done.length === CHECKS.length ? "/nouri/thumbs-up.webp" : "/nouri/thinking.webp"} alt="" className="h-32 lg:h-40 w-auto object-contain drop-shadow-md -mb-2 self-end" />
      </div>
      <ol className="mt-6 grid sm:grid-cols-2 gap-3">
        {CHECKS.map((c, i) => {
          const on = done.includes(i);
          return (
            <li key={c} className={`rounded-2xl border p-4 transition-colors ${on ? "bg-white border-emerald-300" : "bg-white/70 border-white"}`}>
              <label className="flex gap-3 items-start cursor-pointer">
                <input type="checkbox" checked={on} onChange={() => toggle(i)} className="sr-only peer" />
                <span className={`w-6 h-6 flex-shrink-0 rounded-lg border-2 flex items-center justify-center peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-ink ${on ? "bg-emerald-600 border-emerald-600 text-white" : "border-foreground/25 bg-white"}`}>
                  {on && <Check className="w-4 h-4" aria-hidden="true" />}
                </span>
                <span className="text-sm leading-relaxed">{c}</span>
              </label>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ---------- page ---------- */

export default function SkipQuiz() {
  return (
    <div className="min-h-screen">
      <div className="max-w-[1076px] mx-auto px-5 pt-10 pb-16 lg:pt-16">
        <a href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Designing an AI chat people can trust
        </a>

        <header className="relative mt-8 max-w-3xl lg:max-w-none">
          <img
            src="/nouri/teacher.webp"
            alt="Nouri the fox in round glasses, holding a pointer like a teacher"
            className="float-right ml-3 mt-2 h-32 sm:h-40 w-auto lg:float-none lg:ml-0 lg:mt-0 lg:absolute lg:right-0 lg:-bottom-4 lg:h-[260px] pointer-events-none select-none"
          />
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl lg:text-6xl font-bold leading-[1.05]">
              Skip the quiz. Design for <span className="text-brand-ink">the moment</span>.
            </h1>
            <p className="text-base lg:text-lg text-muted-foreground mt-5 leading-relaxed">
              Many fitness and nutrition apps open with 15 or more questions before you see anything useful. They try to build a perfect profile of you. But a profile shows who you were. What you need right now depends on the moment.
            </p>
            <p className="text-sm text-muted-foreground mt-5">
              By <a className="font-semibold text-foreground underline underline-offset-2" href="https://yoannastefanova.com">Yoanna Stefanova</a>, Senior Product Designer · concept screens for Nouri, sample data
            </p>
          </div>
        </header>

        <section className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-10 lg:gap-16 items-center" aria-labelledby="why">
          <div>
            <h2 id="why" className="font-display text-3xl lg:text-4xl font-bold leading-tight">Why the long quiz doesn’t work</h2>
            <div className="mt-6 grid gap-3">
              <div className="rounded-2xl bg-card border border-border p-4">
                <p className="font-semibold">People leave before they see any value</p>
                <p className="text-[15px] text-muted-foreground mt-1 leading-relaxed">Every extra screen before the first plan is one more chance to close the app.</p>
              </div>
              <div className="rounded-2xl bg-card border border-border p-4">
                <p className="font-semibold">Many questions have no honest answer</p>
                <p className="text-[15px] text-muted-foreground mt-1 leading-relaxed">Grams of protein a day? A file with your workout history? Most people guess, or pick “I have no idea”.</p>
              </div>
              <div className="rounded-2xl bg-card border border-border p-4">
                <p className="font-semibold">The answers get old fast</p>
                <p className="text-[15px] text-muted-foreground mt-1 leading-relaxed">You at 7 a.m. before work and you at 10 p.m. after a long day want very different things. The quiz only knows one average you.</p>
              </div>
            </div>
            <p className="text-[15px] text-muted-foreground mt-6 leading-relaxed">
              In{" "}
              <a className="font-semibold text-foreground underline underline-offset-2" href="https://rosenfeldmedia.com/books/sentient-design/">Sentient Design</a>, Josh Clark and Veronika Kindred call the better way being “individualized to moment and context, not to stale profiles.” Not personalized, individualized.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <LongQuiz />
            <p className="text-xs text-muted-foreground mt-3 text-center">Question 12. Most people tap the last answer, or close the app.</p>
          </div>
        </section>

        <section className="mt-20 lg:mt-28" aria-labelledby="moments">
          <h2 id="moments" className="font-display text-3xl lg:text-4xl font-bold leading-tight text-center">Same person, four moments</h2>
          <Moments />
        </section>

        <section className="mt-20 lg:mt-28" aria-labelledby="instead">
          <h2 id="instead" className="font-display text-3xl lg:text-4xl font-bold leading-tight">Five things to do instead</h2>
          <p className="text-[15px] lg:text-base text-muted-foreground mt-3 leading-relaxed max-w-2xl">
            Each one comes with a concept screen for Nouri, the AI coach in my nutrition app Bite &amp; Burn.
          </p>
          <ol className="mt-8 grid gap-4 lg:grid-cols-2">
            {PATTERNS.map((p, i) => (
              <li key={p.title} className={`rounded-[28px] bg-card border border-border p-5 flex flex-col gap-4 shadow-ai-sm ${i === PATTERNS.length - 1 ? "lg:col-span-2 lg:flex-row lg:items-center" : ""}`}>
                <div className={`rounded-3xl bg-background p-4 flex flex-col justify-center ${i === PATTERNS.length - 1 ? "lg:w-1/2 lg:h-[280px]" : "lg:h-[300px]"}`}>
                  <div className="w-full max-w-[320px] mx-auto">{p.example}</div>
                </div>
                <div className={i === PATTERNS.length - 1 ? "lg:w-1/2 lg:px-4" : ""}>
                  <p className="text-xs font-semibold text-brand-ink">{i + 1}</p>
                  <h3 className="font-display text-lg font-bold leading-snug mt-0.5">{p.title}</h3>
                  <p className="text-[15px] text-muted-foreground mt-2 leading-relaxed">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <Checklist />

        <a href="/" className="mt-12 group flex items-center justify-between gap-4 rounded-[28px] bg-card border border-border p-5 lg:p-6 hover:border-foreground/40 transition-colors">
          <span>
            <span className="block text-sm text-muted-foreground">Also by me</span>
            <span className="block font-display text-lg lg:text-xl font-bold mt-0.5">Designing an AI chat people can trust</span>
          </span>
          <ArrowRight className="w-5 h-5 text-brand-ink flex-shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </a>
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
