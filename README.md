# Age Games 🎮

A simple, offline, multilingual (العربية · English · Deutsch) puzzle game.

- **100 stages**, each with **10 very simple puzzles**.
- Puzzles are **generated deterministically** from small reusable templates
  (`src/game/puzzleGenerator.ts`) — no huge hardcoded puzzle database.
- 5 difficulty groups (Child 4–6 → Advanced Simple 16+), all kept easy & family-friendly.
- Arabic UI is **RTL**, English/German are **LTR** — switched automatically.
- Progress (language, unlocked stage, best scores, stars) is saved in **localStorage**.
- React + TypeScript + Vite. No backend, no database, no external APIs.

## Run

```bash
npm install
npm run dev      # development
npm run build    # production build into dist/
```

## Structure

| File | Purpose |
|------|---------|
| `src/i18n/translations.ts` | UI strings for ar/en/de + RTL helper |
| `src/game/puzzleGenerator.ts` | `generateStage(stage, lang)` — template-based puzzles |
| `src/game/storage.ts` | localStorage progress + star scoring |
| `src/components/*` | Language, Home, Age, Stages, Puzzle, Result screens |
| `src/App.tsx` | Screen routing & game state |

### Adding puzzle types

Add a new entry to `PUZZLE_TYPES` and a `case` in `buildPuzzle()` returning a
`Puzzle`. Add any new phrases to the `phrases` map for all three languages.
