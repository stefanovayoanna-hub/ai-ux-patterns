// Each pattern lives in its own file in /patterns and is listed here.
// To add a pattern: create patterns/your-pattern.js (see README) and add it to this list.
import start from "./patterns/start.js";
import draft from "./patterns/draft.js";
import unclear from "./patterns/unclear.js";

const patterns = [start, draft, unclear];

const list = document.getElementById("pattern-list");
const toc = document.getElementById("toc");

patterns.forEach((p, i) => {
  const section = document.createElement("section");
  section.className = "pattern";
  section.id = p.id;
  section.setAttribute("aria-labelledby", `${p.id}-title`);

  section.innerHTML = `
    <div>
      <h2 id="${p.id}-title">${i + 1}. ${p.title}</h2>
      <p class="principle">${p.principle}</p>
      <h3>Why it works</h3>
      <ul class="why">${p.why.map((w) => `<li>${w}</li>`).join("")}</ul>
    </div>
    <div class="demo">
      <p class="demo-label">Live demo · try it</p>
      <div class="demo-body"></div>
    </div>
  `;

  p.render(section.querySelector(".demo-body"));
  list.appendChild(section);

  const li = document.createElement("li");
  li.innerHTML = `<a href="#${p.id}">${i + 1}. ${p.title}</a>`;
  toc.appendChild(li);
});
