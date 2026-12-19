# Sunup ☀️

A daily, gamified learning app for the iPhone Home Screen: Spanish, finance and AI, plus a morning news briefing and three daily mini-games.

**Open it:** https://lb3sson.github.io/sunup/ in Safari → Share → **Add to Home Screen**.

## What's inside

| | |
|---|---|
| 🇪🇸 **Spanish** | 8 units, A2–B1 → advanced: ser/estar, the two pasts, pronouns, por/para, future & perfect tenses, subjunctive I & II, *si* clauses, business Spanish, idioms, native phrases |
| 📈 **Finance** | 7 units: industry map (IB, S&T, AM, HF, PE, VC), 3 statements, markets 101, valuation (EV, comps, DCF), deals (M&A, accretion/dilution, LBOs, ECM/DCM), macro & geopolitics, interview prep |
| 🧠 **AI** | 9 units: maths → neural nets from scratch → PyTorch → language modelling → transformers → training at scale → post-training & alignment (RLHF, DPO, Constitutional AI) → safety & interpretability → build your own model |
| 🗞️ **News** | A daily briefing (markets, macro, geopolitics, deals, AI, AI safety) with a market board, a quiz, and a fresh drill for each course |
| 🎮 **Games** | Palabra (daily Spanish word), Clusters (4 groups of 4), Rush (60-second rapid fire) |

Gamification: XP, levels, daily goal, streaks with streak freezes, hearts, combos, gems, perfect-lesson bonuses, badges, a 12-week heatmap and mistake review.

Progress is stored on the device (Me → Backup lets you move it to another device).

## Daily news job

`.github/workflows/daily-news.yml` runs `scripts/generate_news.py` every day at 05:17 UTC. It asks Claude, with web search, for the day's real news and writes `news/today.json` (plus an archive copy).

Setup: add a repository secret named `ANTHROPIC_API_KEY` (Settings → Secrets and variables → Actions). Run it any time from Actions → *Daily briefing* → *Run workflow*. Until the first run, the app shows a starter pack of evergreen explainers.

## Development

It's plain HTML/CSS/JS with no build step.

```
python3 -m http.server 8000   # then open http://localhost:8000
```

Course content lives in `js/content-*.js` (see the format comment at the top of `content-es.js`).
