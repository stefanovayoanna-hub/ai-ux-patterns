// Pattern: the AI makes a draft, the person checks it and saves it.
const items = [
  { name: "Grilled chicken", amount: 120, unit: "g", step: 10, kcalPer: 1.65, confidence: "high", note: "" },
  { name: "Brown rice", amount: 150, unit: "g", step: 10, kcalPer: 1.12, confidence: "medium", note: "Could also be quinoa" },
  { name: "Olive oil", amount: 1, unit: "tbsp", step: 0.5, kcalPer: 119, confidence: "low", note: "Assumed 1 tbsp" },
];

const label = { high: "Sure", medium: "Check", low: "Guess" };

export default {
  id: "draft",
  title: "Draft first, the person saves",
  principle: "The AI never saves on its own. It prepares a draft, shows how sure it is, and the person confirms.",
  why: [
    "Mistakes are caught before they reach the data, not after.",
    "Confidence tells people where to look, so they don't have to check everything.",
    "Notes explain the guess in plain words, like “Could also be quinoa”.",
  ],
  render(root) {
    const state = items.map((it) => ({ ...it }));

    root.innerHTML = `
      <div class="bubble">Looks like a chicken bowl. Check the rice and the oil, I'm less sure about those.</div>
      <div class="card">
        <div class="card-head">
          <p class="card-kicker">Draft · not saved yet</p>
          <p class="card-title">Chicken grain bowl</p>
        </div>
        <ul class="draft-items" style="list-style:none;margin:0;padding:0"></ul>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;border-top:1px solid var(--line)">
          <span class="total" style="font-weight:600"></span>
          <button class="btn btn-primary log">Log meal</button>
        </div>
      </div>
      <p class="status" role="status" aria-live="polite"></p>
    `;

    const ul = root.querySelector(".draft-items");
    const total = root.querySelector(".total");
    const status = root.querySelector(".status");

    const draw = () => {
      ul.innerHTML = state
        .map(
          (it, i) => `
        <li style="display:flex;align-items:center;gap:12px;padding:12px 16px;${i ? "border-top:1px solid var(--line)" : ""}">
          <div style="flex:1;min-width:0">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span style="font-weight:500">${it.name}</span>
              <span class="chip chip-${it.confidence}">${label[it.confidence]}</span>
            </div>
            ${it.note ? `<div style="font-size:13px;color:var(--ink-mute)">${it.note}</div>` : ""}
          </div>
          <div style="display:flex;align-items:center;gap:6px">
            <button class="btn btn-ghost" data-i="${i}" data-dir="-1" aria-label="Less ${it.name}" style="min-width:44px;padding:0">−</button>
            <span style="min-width:64px;text-align:center;font-variant-numeric:tabular-nums">${it.amount} ${it.unit}</span>
            <button class="btn btn-ghost" data-i="${i}" data-dir="1" aria-label="More ${it.name}" style="min-width:44px;padding:0">+</button>
          </div>
        </li>`
        )
        .join("");
      const kcal = state.reduce((s, it) => s + it.amount * it.kcalPer, 0);
      total.textContent = `${Math.round(kcal)} kcal`;
    };

    ul.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-i]");
      if (!b) return;
      const it = state[+b.dataset.i];
      it.amount = Math.max(0, +(it.amount + +b.dataset.dir * it.step).toFixed(1));
      it.confidence = "high"; // the person changed it, so now it's confirmed
      it.note = "Changed by you";
      status.textContent = "";
      draw();
    });

    root.querySelector(".log").addEventListener("click", () => {
      status.textContent = "Saved. Only you can save a meal, the AI just prepared the draft.";
    });

    draw();
  },
};
