// Pattern: the AI makes a draft, the person checks it, fixes it and saves it.
import { mealPhoto } from "./meal-photo.js";

const startItems = [
  { name: "Grilled chicken", amount: 120, unit: "g", step: 10, kcalPer: 1.65, confidence: "high", note: "" },
  { name: "Brown rice", amount: 150, unit: "g", step: 10, kcalPer: 1.12, confidence: "medium", note: "Could also be quinoa" },
  { name: "Olive oil", amount: 1, unit: "tbsp", step: 0.5, kcalPer: 119, confidence: "low", note: "Assumed 1 tbsp" },
];

// Units a person can pick when adding an ingredient, with a rough step and kcal per unit for the demo.
const units = {
  g: { step: 10, kcal: 1.5 },
  ml: { step: 10, kcal: 0.5 },
  tbsp: { step: 0.5, kcal: 60 },
  tsp: { step: 0.5, kcal: 20 },
  piece: { step: 1, kcal: 80 },
  slice: { step: 1, kcal: 80 },
  cup: { step: 0.5, kcal: 200 },
};

const label = { high: "Sure", medium: "Check", low: "Guess", you: "Added by you" };

export default {
  id: "draft",
  title: "Draft first, the person saves",
  principle: "The AI never saves on its own. It prepares a draft, shows how sure it is, and the person fixes what's wrong and confirms.",
  why: [
    "Mistakes are caught before they reach the data, not after.",
    "Confidence tells people where to look, so they don't have to check everything.",
    "Notes explain the guess in plain words, like “Could also be quinoa”.",
    "The AI will miss things. The person can add what it didn't see or remove what isn't there.",
  ],
  render(root) {
    const state = startItems.map((it) => ({ ...it }));

    root.innerHTML = `
      <div class="user-photo">${mealPhoto}</div>
      <div class="bubble" style="margin-top:12px">Looks like a chicken bowl. Check the rice and the oil, I'm less sure about those.</div>
      <div class="card">
        <div class="card-head" style="display:flex;gap:12px;align-items:center">
          <div class="thumb" aria-hidden="true">${mealPhoto}</div>
          <div>
            <p class="card-kicker">Draft · not saved yet</p>
            <p class="card-title">Chicken grain bowl</p>
          </div>
        </div>
        <ul class="draft-items" style="list-style:none;margin:0;padding:0"></ul>
        <div class="add-area" style="padding:8px 16px;border-top:1px solid var(--line)"></div>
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
    const addArea = root.querySelector(".add-area");

    const drawItems = () => {
      ul.innerHTML = state
        .map(
          (it, i) => `
        <li style="display:flex;align-items:center;gap:8px;padding:12px 16px;${i ? "border-top:1px solid var(--line)" : ""}">
          <div style="flex:1;min-width:0">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span style="font-weight:500">${it.name}</span>
              <span class="chip chip-${it.confidence}">${label[it.confidence]}</span>
            </div>
            ${it.note ? `<div style="font-size:13px;color:var(--ink-mute)">${it.note}</div>` : ""}
          </div>
          <div style="display:flex;align-items:center;gap:4px">
            <button class="btn btn-ghost icon-btn" data-i="${i}" data-dir="-1" aria-label="Less ${it.name}">−</button>
            <span style="min-width:60px;text-align:center;font-variant-numeric:tabular-nums">${it.amount} ${it.unit}</span>
            <button class="btn btn-ghost icon-btn" data-i="${i}" data-dir="1" aria-label="More ${it.name}">+</button>
            <button class="btn icon-btn remove" data-remove="${i}" aria-label="Remove ${it.name}">×</button>
          </div>
        </li>`
        )
        .join("");
      const kcal = state.reduce((s, it) => s + it.amount * it.kcalPer, 0);
      total.textContent = `${Math.round(kcal)} kcal`;
    };

    const drawAddButton = () => {
      addArea.innerHTML = `<button class="btn btn-link add-open">+ Add an ingredient the AI missed</button>`;
      addArea.querySelector(".add-open").addEventListener("click", drawAddForm);
    };

    const drawAddForm = () => {
      addArea.innerHTML = `
        <form class="add-form" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:8px 0">
          <label style="grid-column:1 / -1">
            <span class="field-label">Ingredient</span>
            <input class="field" name="ingredient" required placeholder="e.g. Avocado" autocomplete="off">
          </label>
          <label>
            <span class="field-label">Amount</span>
            <input class="field" name="amount" type="number" min="0.5" step="0.5" value="50" required>
          </label>
          <label>
            <span class="field-label">Unit</span>
            <select class="field" name="unit">
              ${Object.keys(units).map((u) => `<option value="${u}">${u}</option>`).join("")}
            </select>
          </label>
          <div style="grid-column:1 / -1;display:flex;gap:8px;justify-content:flex-end">
            <button class="btn btn-ghost cancel" type="button">Cancel</button>
            <button class="btn btn-primary" type="submit">Add</button>
          </div>
        </form>`;
      const form = addArea.querySelector("form");
      form.ingredient.focus();
      form.querySelector(".cancel").addEventListener("click", drawAddButton);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = form.ingredient.value.trim();
        const amount = Math.max(0.5, +form.amount.value || 0);
        const unit = form.unit.value;
        if (!name) return;
        state.push({ name, amount, unit, step: units[unit].step, kcalPer: units[unit].kcal, confidence: "you", note: "The AI didn't see this one" });
        status.textContent = `${name} added to the draft.`;
        drawItems();
        drawAddButton();
      });
    };

    ul.addEventListener("click", (e) => {
      const rm = e.target.closest("button[data-remove]");
      if (rm) {
        const [gone] = state.splice(+rm.dataset.remove, 1);
        status.textContent = `${gone.name} removed from the draft.`;
        drawItems();
        return;
      }
      const b = e.target.closest("button[data-i]");
      if (!b) return;
      const it = state[+b.dataset.i];
      it.amount = Math.max(0, +(it.amount + +b.dataset.dir * it.step).toFixed(1));
      if (it.confidence !== "you") {
        it.confidence = "high"; // the person changed it, so now it's confirmed
        it.note = "Changed by you";
      }
      status.textContent = "";
      drawItems();
    });

    root.querySelector(".log").addEventListener("click", () => {
      status.textContent = "Saved. Only you can save a meal, the AI just prepared the draft.";
    });

    drawItems();
    drawAddButton();
  },
};
