// Pattern: an empty chat starts from what's happening today, not from "How can I help you?".
const day = {
  name: "Anna",
  kcal: 1240,
  kcalTarget: 2000,
  proteinLeft: 45,
  meals: { breakfast: true, lunch: false, dinner: false },
  now: "lunch",
};

const mealName = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" };

export default {
  id: "start",
  title: "Start from context, not a blank chat",
  principle: "An empty chat doesn't ask “How can I help you?”. It shows where the person is today and suggests the one thing that makes sense right now.",
  why: [
    "People don't know what to type into an empty box. A clear next step gets them started.",
    "The suggestion comes from their own day, so it feels useful, not generic.",
    "Quick actions and examples show what the AI can do without a tutorial.",
  ],
  render(root) {
    const left = day.kcalTarget - day.kcal;
    const pct = Math.round((day.kcal / day.kcalTarget) * 100);
    const actions = {
      snap: "Opening the camera for your lunch…",
      describe: "Okay, tell me what you had for lunch.",
      ideas: "Here are 3 lunches with 40+ g protein under 600 kcal.",
      trained: "Nice. How long did you train, and what did you do?",
    };

    root.innerHTML = `
      <div class="card" style="margin-top:0;padding:16px">
        <p class="field-label" style="margin:0">Today so far</p>
        <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin-top:4px">
          <p style="margin:0;font-size:22px;font-weight:700">${day.kcal.toLocaleString("en")}
            <span style="font-size:14px;font-weight:500;color:var(--ink-mute)">/ ${day.kcalTarget.toLocaleString("en")} kcal</span>
          </p>
          <span style="font-size:13px;font-weight:600;color:var(--accent)">${left} left</span>
        </div>
        <div class="progress" role="progressbar" aria-label="Calories today" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <span style="width:${pct}%"></span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
          ${Object.entries(day.meals)
            .map(([m, done]) =>
              done
                ? `<span class="chip chip-high">${mealName[m]} ✓</span>`
                : m === day.now
                ? `<span class="chip chip-medium">${mealName[m]} not logged</span>`
                : `<span class="chip chip-you">${mealName[m]}</span>`
            )
            .join("")}
        </div>
      </div>

      <div class="bubble" style="margin-top:12px">
        Hi ${day.name}! Lunch isn't in yet. Want to snap it? You still have <strong>${day.proteinLeft} g protein</strong> to go today.
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">
        <button class="btn btn-primary quick" data-a="snap" style="border-radius:var(--radius);height:auto;padding:12px 14px;text-align:left">
          <span style="display:block">Snap my lunch</span>
          <span style="display:block;font-weight:400;font-size:13px">Photo → draft to check</span>
        </button>
        <button class="btn btn-ghost quick" data-a="describe" style="border-radius:var(--radius);height:auto;padding:12px 14px;text-align:left">
          <span style="display:block">Describe it</span>
          <span style="display:block;font-weight:400;font-size:13px;color:var(--ink-mute)">“Chicken bowl, no dressing”</span>
        </button>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:12px">
        <button class="btn btn-ghost suggestion quick" data-a="ideas">High-protein lunch ideas</button>
        <button class="btn btn-ghost suggestion quick" data-a="trained">I trained legs today</button>
      </div>
      <p class="status" role="status" aria-live="polite"></p>
    `;

    const status = root.querySelector(".status");
    root.addEventListener("click", (e) => {
      const b = e.target.closest(".quick");
      if (b) status.textContent = actions[b.dataset.a];
    });
  },
};
