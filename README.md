# The Seventh Kingdom

*Some kingdoms are conquered. Some are forgotten. And some are hidden for a reason.*

An interactive twenty-chapter fantasy novel, illustrated world atlas, royal character codex, enchanted bestiary, and epilogue experience set in the world of **Aetheria**. Built with React, TypeScript, Tailwind CSS v4, Vite, React Router, and Framer Motion (`motion/react`).

---

## Features Across All Eight Pages

1. **The Enchanted Entrance (`/`)**: Full-screen castle backdrop, soaring animated dragons, drifting mist, floating golden particles, and resume-reading support.
2. **The Ancient Prophecy (`/prophecy`)**: Illuminated manuscript chronicling the world before the seven kingdoms, the guardian dragons, the Sundering, and the central prophecy.
3. **The Seven Kingdoms (`/kingdoms`)**: Interactive SVG cartographic map of Eldoria, Veyrath, Sylvaris, Aqualis, Ignivar, Aerwyn, and the veiled seventh kingdom of Aetherion.
4. **The Royal Archives (`/archives`)**: Three-column character codex featuring all ten principal characters and chapter-gated secrets.
5. **The Enchanted Bestiary (`/bestiary`)**: Searchable and filterable encyclopedia of thirteen mythical species with detailed dossier modals.
6. **The Storybook (`/story` & `/story/:chapterId`)**: Complete 5-part, 20-chapter fantasy novel with scene artwork, Obsidian and Parchment themes, bookmarks, scroll reading progress, completion tracking, Free Exploration toggle, and an offline Web Audio API ambient harp soundscape.
7. **The Forgotten Truth (`/secrets`)**: Seven wax-sealed parchment manuscripts with interactive candlelight hidden-clue discovery.
8. **The Final Awakening (`/awakening`)**: Multi-act cinematic epilogue, seven-year reunion, and safe replay controls.

---

## Running Locally (Windows PowerShell, macOS & Linux)

Ensure Node.js 20+ is installed.

```powershell
# 1. Install dependencies
npm install

# 2. Start local development server on port 3000
npm run dev
```

Open `http://localhost:3000` in your browser.

### Type Checking & Production Build

```powershell
# Run TypeScript check
npm run lint

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Project Documentation & Structure

- `PROJECT_AUDIT.md` — Complete technical, UX, accessibility, and story continuity audit.
- `docs/STORY_BIBLE.md` — Canonical reference for characters, kingdoms, dragons, and plot continuity.
- `docs/ASSET_INVENTORY.md` — Verified dimensions, file sizes, and assignments for all artwork assets.
- `src/data/` — Modular story chapters (`chapters/part1..5.ts`), kingdoms, characters, creatures, lore, and Vite-bundled asset manifest (`assets.ts`).
- `src/context/StoryContext.tsx` — Sanitized `localStorage` persistence for reading progress, bookmarks, discovered clues, and theme settings.
- `src/utils/ambientAudio.ts` — Pure Web Audio API harmonic drone and chimes requiring no external audio files or API keys.
