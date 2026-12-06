// Pattern: when the input is unclear, the AI doesn't guess. It says why and offers ways forward.
export default {
  id: "unclear",
  title: "Unclear input, no guessing",
  principle: "When the AI can't read the input, it says so in plain words and offers clear ways forward instead of making up numbers.",
  why: [
    "A confident wrong answer hurts trust more than an honest “I can't see this”.",
    "The reason (“the photo is too dark”) tells people how to fix it.",
    "Three ways forward mean nobody gets stuck.",
  ],
  render(root) {
    const options = [
      { title: "Retake the photo", hint: "Daylight, from above works best", reply: "Opening the camera…" },
      { title: "Describe it instead", hint: "A few words are enough", reply: "Okay, tell me what you ate." },
      { title: "Pick a recent meal", hint: "Log something you had before", reply: "Here are your last 3 meals." },
    ];

    root.innerHTML = `
      <div class="bubble">
        <strong style="display:block;margin-bottom:4px">I can't see this one clearly</strong>
        The photo is too dark, so I won't guess the calories. How would you like to log it?
      </div>
      <div class="options" style="display:grid;gap:8px;margin-top:12px">
        ${options
          .map(
            (o, i) => `
          <button class="btn btn-ghost" data-i="${i}" style="display:block;text-align:left;border-radius:var(--radius);height:auto;padding:12px 16px">
            <span style="display:block">${o.title}</span>
            <span style="display:block;font-weight:400;font-size:13px;color:var(--ink-mute)">${o.hint}</span>
          </button>`
          )
          .join("")}
      </div>
      <p class="status" role="status" aria-live="polite"></p>
    `;

    const status = root.querySelector(".status");
    root.querySelector(".options").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-i]");
      if (b) status.textContent = options[+b.dataset.i].reply;
    });
  },
};
