// Pattern: when something goes wrong, the AI doesn't guess. It says why, in plain words, and offers a way forward.
const cases = [
  {
    key: "photo",
    tab: "Unclear photo",
    title: "I can't see this one clearly",
    text: "The photo is too dark, so I won't guess the calories. How would you like to log it?",
    options: [
      { title: "Retake the photo", hint: "Daylight, from above works best", reply: "Opening the camera…" },
      { title: "Describe it instead", hint: "A few words are enough", reply: "Okay, tell me what you ate." },
      { title: "Pick a recent meal", hint: "Log something you had before", reply: "Here are your last 3 meals." },
    ],
  },
  {
    key: "save",
    tab: "Save failed",
    title: "Couldn't save that",
    text: "Your connection dropped while saving. Your draft is still here, nothing is lost.",
    options: [
      { title: "Try again", hint: "Usually works on the second try", reply: "Saved. All good now." },
      { title: "Keep it for later", hint: "I'll keep the draft until you're back online", reply: "Draft kept. I'll remind you to save it." },
    ],
  },
  {
    key: "scope",
    tab: "Out of scope",
    title: "That's a question for a doctor",
    text: "I can help with meals and training, but I can't give medical advice about your medication. My numbers are estimates, not medical advice.",
    options: [
      { title: "Back to my meals", hint: "Log or plan something to eat", reply: "Sure, what would you like to log?" },
      { title: "Note it for my doctor", hint: "Save the question so you remember to ask", reply: "Saved to your notes." },
    ],
  },
];

export default {
  id: "unclear",
  title: "When it goes wrong, say why and what next",
  principle: "When the AI can't read the input, can't finish the job or is asked something outside its limits, it says so in plain words and offers clear ways forward. It never makes up an answer.",
  why: [
    "A confident wrong answer hurts trust more than an honest “I can't”.",
    "The reason (“the photo is too dark”) tells people how to fix it.",
    "Saying that nothing is lost takes the stress out of an error.",
    "Clear limits keep people safe, and a way forward means nobody gets stuck.",
  ],
  render(root) {
    root.innerHTML = `
      <div class="tabs" role="tablist" aria-label="What went wrong">
        ${cases
          .map(
            (c, i) => `<button class="tab" role="tab" id="tab-${c.key}" aria-selected="${i === 0}" aria-controls="panel-unclear" data-i="${i}">${c.tab}</button>`
          )
          .join("")}
      </div>
      <div id="panel-unclear" role="tabpanel" class="case"></div>
      <p class="status" role="status" aria-live="polite"></p>
    `;

    const panel = root.querySelector(".case");
    const status = root.querySelector(".status");
    const tabs = [...root.querySelectorAll(".tab")];

    const show = (i) => {
      const c = cases[i];
      tabs.forEach((t, j) => t.setAttribute("aria-selected", String(j === i)));
      panel.setAttribute("aria-labelledby", `tab-${c.key}`);
      status.textContent = "";
      panel.innerHTML = `
        <div class="bubble" style="margin-top:12px">
          <strong style="display:block;margin-bottom:4px">${c.title}</strong>
          ${c.text}
        </div>
        <div class="options" style="display:grid;gap:8px;margin-top:12px">
          ${c.options
            .map(
              (o, k) => `
            <button class="btn btn-ghost option" data-k="${k}">
              <span style="display:block">${o.title}</span>
              <span style="display:block;font-weight:400;font-size:13px;color:var(--ink-mute)">${o.hint}</span>
            </button>`
            )
            .join("")}
        </div>`;
      panel.querySelector(".options").addEventListener("click", (e) => {
        const b = e.target.closest("button[data-k]");
        if (b) status.textContent = c.options[+b.dataset.k].reply;
      });
    };

    root.querySelector(".tabs").addEventListener("click", (e) => {
      const t = e.target.closest(".tab");
      if (t) show(+t.dataset.i);
    });
    root.querySelector(".tabs").addEventListener("keydown", (e) => {
      const cur = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const next = (cur + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        show(next);
        tabs[next].focus();
      }
    });

    show(0);
  },
};
