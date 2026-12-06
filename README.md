# AI UX Patterns

Small, live patterns for designing AI that people can trust and control.
Each pattern solves one moment where an AI can go wrong, and shows how the person stays in charge.

By [Yoanna Stefanova](https://yoannastefanova.com), Senior Product Designer.

## Patterns

1. **Start from context, not a blank chat.** An empty chat shows where the person is today and suggests the one thing that makes sense now.
2. **Draft first, the person saves.** The AI prepares a draft with confidence for each item. The person can change amounts, add what the AI missed (with any unit) or remove what isn't there, and only the person saves.
3. **When it goes wrong, say why and what next.** Unclear photo, a failed save, or a question outside the AI's limits: it says why in plain words and offers ways forward.

## Run it

No build step. Open `index.html` through any local server, for example:

```
npx serve .
```

The live page is published with GitHub Pages from the `main` branch.

## Add a pattern

Each pattern is its own file in `patterns/` and its own pull request.

1. Create a branch, for example `pattern/why-this-answer`.
2. Add `patterns/your-pattern.js` that exports:
   - `id`: short id used in the URL
   - `title`: the pattern name
   - `principle`: one sentence, the rule of the pattern
   - `why`: two or three short reasons
   - `render(root)`: builds the live demo inside `root`
3. Import it in `main.js` and add it to the `patterns` list.
4. Use the tokens in `styles.css` (colors, spacing, radius). Don't hardcode new colors.
5. Check accessibility: text contrast passes WCAG AA, buttons are at least 44px, everything works with the keyboard.
6. Open a pull request with a short description and a before/after screenshot.
