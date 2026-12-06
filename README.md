# Designing an AI chat people can trust

A quick guide with eleven rules for putting an AI chat inside a product. Each rule has a live example from Nouri, the AI coach in my nutrition app Bite & Burn. The phone preview works, so you can tap through it.

Live: https://aichat.yoannastefanova.com

## Run it locally

```
npm install
npm run dev
```

## Where things live

- `src/rules.js` holds the eleven rules (title, what the AI does, what the person does, why, checklist question).
- `src/components/Phone.jsx` holds the phone scenes, one per rule.
- `src/App.jsx` is the page layout.
- `public/nouri/` has the Nouri images.

## Adding a rule

1. Add an entry to `src/rules.js`.
2. Add a matching scene in `src/components/Phone.jsx`.
3. Open a pull request. Vercel builds a preview link for it.

By Yoanna Stefanova
