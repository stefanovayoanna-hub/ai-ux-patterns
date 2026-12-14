import React from "react";
import { Clock, Repeat } from "lucide-react";

// "Sentient Design in practice": four things in the real Nouri app, each with a small example.

function HomeCard() {
  return (
    <div className="rounded-3xl bg-brand text-white p-4 flex flex-col gap-1.5">
      <p className="text-xs flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" aria-hidden="true" /> 17:30 · no dinner logged</p>
      <p className="font-semibold">Dinner isn’t in yet</p>
      <p className="text-[13px] leading-relaxed">Snap a photo. Nouri drafts it, you check it.</p>
      <span className="mt-1.5 h-10 rounded-full bg-white text-brand-ink text-sm font-semibold flex items-center justify-center">Snap my dinner</span>
    </div>
  );
}

function WorkoutDraft() {
  return (
    <div className="rounded-3xl bg-white border border-border p-4 flex flex-col gap-2.5">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Draft · not saved yet</p>
        <p className="text-sm font-semibold">Walk after lunch</p>
      </div>
      <div className="flex items-center justify-between rounded-2xl bg-muted px-3 py-2">
        <div>
          <p className="font-display font-bold">≈ 120 kcal</p>
          <p className="text-[11px] text-muted-foreground">Check · estimated from time</p>
        </div>
        <span className="text-xs font-semibold rounded-full bg-white px-3 py-2 whitespace-nowrap">30 min</span>
      </div>
      <span className="h-10 rounded-full bg-brand text-white text-sm font-semibold flex items-center justify-center">Log workout · 30 min</span>
    </div>
  );
}

function LimitStates() {
  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-3xl bg-white border border-border p-4">
        <div className="grid grid-cols-10 gap-[3px]" role="img" aria-label="2 of 10 AI actions left today">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className={`h-1 rounded-full ${i < 2 ? "bg-brand" : "bg-border"}`} />
          ))}
        </div>
        <p className="text-[11px] font-semibold text-brand-ink mt-2">Demo · only 2 AI actions left today</p>
      </div>
      <div className="rounded-3xl bg-white border border-border p-4">
        <p className="text-sm font-semibold">Nouri is resting until tomorrow</p>
        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">This demo allows 10 AI actions a day so it stays free to try. Your log, meals and recipes are still here.</p>
      </div>
    </div>
  );
}

function UsualCard() {
  const rows = [["Overnight oats with berries", "380 kcal · 16 g protein"], ["Greek yogurt with granola", "310 kcal · 21 g protein"]];
  return (
    <div className="rounded-3xl bg-brand text-white p-4 flex flex-col gap-2">
      <p className="text-xs flex items-center gap-1.5"><Repeat className="w-3.5 h-3.5" aria-hidden="true" /> 07:40 · weekday morning</p>
      <p className="font-semibold">One of your usual breakfasts?</p>
      {rows.map(([name, meta]) => (
        <div key={name} className="bg-white text-foreground rounded-2xl py-2 pl-3 pr-2 flex items-center gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-semibold truncate">{name}</p>
            <p className="text-[11px] text-muted-foreground">{meta}</p>
          </div>
          <span className="h-8 px-3 rounded-full bg-brand/10 text-brand-ink text-xs font-semibold flex items-center">Use</span>
        </div>
      ))}
      <p className="text-[11px] leading-relaxed">You had these on 8 of your last 10 weekday mornings.</p>
    </div>
  );
}

const POINTS = [
  {
    title: "Home changes with your day",
    text: "Simple rules choose up to three cards for the moment, based on the time of day, what you logged and your goals. Each card has one short line that says why it is there. The rules use no AI, so they cost nothing and always behave the same way.",
    example: <HomeCard />,
  },
  {
    title: "The AI drafts, you decide",
    text: "Meals and workouts follow the same pattern: Nouri makes a draft, you check it and tap Log. You tell Nouri things in one place, the chat, and the other screens are for looking back. In the Journal, “Log again” repeats a past meal or workout without any AI.",
    example: <WorkoutDraft />,
  },
  {
    title: "A limit you can see coming",
    text: "The live demo gives each person 10 AI actions a day. A small bar shows how many are left. When they run out, Nouri says so calmly and points back to your day.",
    example: <LimitStates />,
  },
  {
    title: "It learns your usuals",
    text: "Casual intelligence: Nouri notices the meals you repeat, with weekdays and weekends kept apart, and offers them as one-tap drafts. Simple rules, no AI, a reason on every suggestion, and you still tap Log. “Not today” hides it, and three no’s in a row pause it for a week.",
    example: <UsualCard />,
  },
];

export default function InPractice() {
  return (
    <section className="mt-20 max-w-3xl lg:max-w-[1036px] lg:mx-auto" aria-labelledby="in-practice">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand-ink">Beyond the chat</p>
      <h2 id="in-practice" className="font-display text-3xl lg:text-4xl font-bold leading-tight mt-2">Sentient Design in practice</h2>
      <p className="text-[15px] lg:text-base text-muted-foreground mt-3 leading-relaxed max-w-2xl">
        I’m reading{" "}
        <a className="font-semibold text-foreground underline underline-offset-2" href="https://rosenfeldmedia.com/books/sentient-design/">Sentient Design</a>{" "}
        by Josh Clark and Veronika Kindred. Their main idea is that the interface should adapt to the person, instead of the person adapting to the interface. These are four places where I applied it in Nouri.
      </p>
      <ol className="mt-8 grid gap-4 lg:grid-cols-2">
        {POINTS.map((p, i) => (
          <li key={p.title} className="rounded-[28px] bg-card border border-border p-5 flex flex-col gap-4 shadow-ai-sm">
            <div className="rounded-3xl bg-background p-4 lg:h-[280px] flex flex-col justify-center"><div className="w-full max-w-[340px] mx-auto">{p.example}</div></div>
            <div>
              <p className="text-xs font-semibold text-brand-ink">{i + 1}</p>
              <h3 className="font-display text-lg font-bold leading-snug mt-0.5">{p.title}</h3>
              <p className="text-[15px] text-muted-foreground mt-2 leading-relaxed">{p.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <a href="/skip-the-quiz" className="mt-6 group flex items-center justify-between gap-4 rounded-[28px] bg-brand text-white p-5 lg:p-6 hover:bg-brand-ink transition-colors">
        <span>
          <span className="block text-sm text-white/85">Next guide</span>
          <span className="block font-display text-lg lg:text-xl font-bold mt-0.5">Skip the quiz. Design for the moment.</span>
        </span>
        <span aria-hidden="true" className="text-2xl group-hover:translate-x-1 transition-transform">→</span>
      </a>
    </section>
  );
}
