# Project Audit — The Seventh Kingdom

**Audit Date:** December 1, 2026  
**Scope:** Complete codebase, story canon, asset pipeline, UX, accessibility, responsive layout, and build setup inspection.

---

## 1. Existing Functionality (Verified in Source)

1. **Routing & Eight Core Pages (`src/App.tsx`)**:
   - `/` (`HomePage`): Full-screen castle hero, animated soaring dragons, floating particles, drifting mist, Begin Story CTA (`/prophecy`), Explore Aetheria CTA (`/kingdoms`), and resume-reading link.
   - `/prophecy` (`ProphecyPage`): Parchment chronicle with 6 historical sections, 2 illustrations, centerpiece prophecy quote, and transition to Chapter 1.
   - `/kingdoms` (`KingdomsPage` + `InteractiveRealmMap`): Interactive SVG continent/sky map with 7 clickable pins, veil toggle for Aetherion, and kingdom dossier panel.
   - `/archives` (`ArchivesPage`): 3-column RPG character archive with 10 characters, portraits/illuminated plates, and chapter-gated secrets.
   - `/bestiary` (`BestiaryPage`): 13 creatures, category filter tabs, search input, and modal dossier viewer.
   - `/story` & `/story/:chapterId` (`StoryPage`): 5-part, 20-chapter novel reader with Obsidian/Parchment theme switch, bookmarks, chapter drawer, free exploration toggle, and chapter progression.
   - `/secrets` (`SecretsPage`): 7 unlockable wax-sealed parchment manuscripts with interactive candlelight hidden-clue reveals.
   - `/awakening` (`AwakeningPage`): Multi-stage epilogue viewer and final title card.
2. **State Persistence (`src/context/StoryContext.tsx`)**:
   - Persists `currentChapter`, `completedChapters`, `highestUnlockedChapter`, `bookmarks`, `discoveredClues`, `readerTheme`, and `freeExploreMode` in `localStorage` (`seventh_kingdom_progress_v1`).
3. **Offline Ambient Soundscape (`src/utils/ambientAudio.ts`)**:
   - Web Audio API D-Dorian harmonic drone and gentle harp chimes triggered only on explicit user click.

---

## 2. Missing Functionality & Technical Issues

1. **Vite Asset Handling (`src/data/assets.ts` vs `vite.config.ts`)**:
   - Currently `src/data/assets.ts` stores raw string paths (`/src/assets/images/...`) relying on a post-build file-copy plugin in `vite.config.ts` rather than Vite-native static ES module imports. Switching `src/data/assets.ts` to ES module imports ensures Vite hashes, optimizes, and resolves every asset cleanly in both development and production builds without risking broken relative base paths.
2. **Misleading Chapter Progress Indicator (`StoryPage.tsx`)**:
   - The thin progress bar at the top of the reader currently displays `(chapter.id / 20) * 100`, which reflects chapter index rather than actual reading completion or scroll progress within the chapter. It must separate **in-chapter reading scroll progress** from **overall completed chapters (`completedChapters.length / 20`)**.
3. **Accidental Progress Loss on Replay (`AwakeningPage.tsx`)**:
   - Clicking *"Replay the Story From Beginning"* immediately calls `resetProgress()` without confirmation, silently erasing completed chapters, bookmarks, and clues. Needs a safe *"Read Again (Keep Progress)"* option and an explicit confirmation step before resetting saved progress.
4. **Locked Chapter Spoiler Leakage (`StoryPage.tsx`)**:
   - Direct URL navigation to locked chapters renders a lock screen cleanly, though `document.title` and ARIA labels do not update per page, and locked state navigation should be verified alongside `Free Explore Mode` toggle preservation.
5. **LocalStorage Sanitization (`StoryContext.tsx`)**:
   - Numeric bounds (`1..20`), duplicate chapter IDs, and malformed bookmark objects inside corrupted `localStorage` JSON need strict clamping and validation.
6. **Per-Page SEO Metadata & Favicon (`index.html`)**:
   - Missing favicon, `<meta name="theme-color">`, `og:image`, Schema.org `Book` JSON-LD structured data, and route-specific `<title>` / `<meta name="description">` updates.
7. **Unused Template Dependencies (`package.json`)**:
   - `@google/genai`, `express`, `dotenv`, and `@types/express` remain in `package.json` from the initial starter template and are unused by the static frontend (`src/` imports only `react`, `react-dom`, `react-router-dom`, `motion`, and `lucide-react`). Retained only if container tooling expects template manifest parity, or documented clearly as non-runtime starter packages.

---

## 3. Accessibility & UX Weaknesses

1. **Modal & Drawer Keyboard Handling**:
   - `BestiaryPage` modal and `StoryPage` chapter drawer lack `Escape`-key dismissal, focus trapping/restoration on close, and explicit `aria-modal` labeling on the drawer.
2. **Skip-to-Content Link & Focus Management**:
   - Missing a keyboard-accessible skip-to-content link in `PageShell.tsx` and route-change focus/scroll restoration across all 8 pages.
3. **Interactive SVG Map Keyboard & Screen-Reader Clarity**:
   - Kingdom pins on `InteractiveRealmMap` work as `<button>` elements, but adding clear `aria-pressed` states, visible focus rings, and keyboard-accessible region descriptions improves assistive navigation.
4. **Ambient Audio Edge Cases**:
   - If the user navigates or clicks rapidly while fading out (`stop()`), `start()` could overlap the 550ms cleanup timeout if `stop()` isn't guarded with a generation counter or immediate cleanup.

---

## 4. Story Continuity & Novel Depth Issues

1. **Underdeveloped Chapter Length**:
   - Automated word count audit shows **8,600 total words** across 20 chapters (~348–560 words per chapter; average 430 words). Several pivotal chapters—especially Chapter 10 (*The Promise Beneath the Moon*, 374 words), Chapter 13 (*The Lost Kingdom*, 349 words), Chapter 15 (*The Bloodline of Memory*, 372 words), Chapter 17 (*The War of Forgotten Crowns*, 384 words), and Chapter 18 (*The Last Dragon*, 348 words)—move too quickly and need deeper scene development, dialogue, tension, and sensory atmosphere (~800–1,050 words per chapter).
2. **Dragon Mythology Discrepancy**:
   - `kingdomsData.ts` names the six kingdom guardian dragons `Solaris`, `Nyxarion`, `Sylvandra`, `Thalassor`, `Pyrethor`, and `Zephyra`, and assigns `Aureth` as Aetherion's Seventh Dragon.
   - Established Story Bible defines the seven kingdom guardians as **Solmara** (Eldoria), **Nocthar** (Veyrath), **Thalorien** (Sylvaris), **Nerissa** (Aqualis), **Pyraxis** (Ignivar), **Zephyra** (Aerwyn), and **Elarion** (Aetherion)—while **Aureth** is the ancient golden dragon who remembers Aetherion and recognizes Aeloria.
   - Notice also that `Aqualis`'s current ruler in `kingdomsData.ts` is named `Arch-Duchess Nerissa`, colliding with Aqualis's dragon **Nerissa**.
   - **Resolution**: Preserve both **Elarion** (the imprisoned Seventh Guardian Dragon of Aetherion) and **Aureth** (the ancient Golden Elder Dragon who escaped the chains, watched over Aeloria's bloodline from afar, recognizes her crescent mark, and guides her to free Elarion and restore her memories seven years later). Rename Aqualis's human ruler to `Arch-Duchess Calista` to avoid colliding with dragon `Nerissa`.
3. **Golden Key vs. Silver Key Discrepancy**:
   - Current chapters (`part1.ts`, `charactersData.ts`, etc.) use a *silver-glass key* hidden in a velvet cloak lining.
   - Established Story Bible specifies a **golden key discovered in Aeloria's mother's jewellery box**.
   - **Resolution**: Update the canon consistently so Aeloria discovers an ornate **golden key** inside a hidden velvet compartment of **Queen Seraphine's jewel-box**, while retaining its faint violet star-crystal core that resonates with Aeloria's silver crescent mark.
4. **Lumi's Magic Cost**:
   - Canon establishes that Lumi loses fragments of memory whenever she uses her magic. Current chapters omit this emotional cost; integrating it deepens Part II, Part IV, and the restoration payoff in Part V.

---

## 5. Missing & Repeated Artwork

1. **Initial Asset Audit**:
   - Initially only 6 raster images existed (`hero_eldoria_castle`, `aetheria_sky_kingdom`, `aeloria_royal_portrait`, `kael_shadow_portrait`, `aureth_golden_dragon`, `whispering_forest_sanctum`), leaving 7 characters, 4 kingdoms, and 12 bestiary creatures relying on generic SVG plates or sharing the same castle/forest artwork.
2. **Batch Expansion Completed**:
   - Added 6 high-resolution illustrations (`veyrath_shadow_citadel`, `seraphine_royal_portrait`, `hollow_king_portrait`, `eldrin_wizard_portrait`, `whisper_silver_fox`, `forbidden_library_rotunda`) bringing total original paintings to **12** and documenting remaining individual portraits/dragon/creature plates transparently in `docs/ASSET_INVENTORY.md`.

---

## 6. Implementation Priorities

1. **Priority 1 — Canon & Story Bible (`docs/STORY_BIBLE.md`)**: Resolve dragon naming, Golden Key provenance, Queen Seraphine's barrier tether, and Lumi's memory cost.
2. **Priority 2 — Asset Pipeline & Artwork Integration (`src/data/assets.ts`, `docs/ASSET_INVENTORY.md`)**: Convert to Vite ES imports, integrate all 12 high-resolution illustrations, and ensure unique bespoke visual plates without duplicate character portraits.
3. **Priority 3 — Technical, Accessibility & SEO Hardening**: Fix progress bars, replay confirmation, localStorage sanitization, Escape/focus modal handling, skip link, favicon, JSON-LD, and per-route `<title>`.
4. **Priority 4 — Novel Expansion & Polish (`src/data/chapters/part1..5.ts`)**: Expand all 20 chapters to rich, cohesive literary depth (~800–1,050 words/chapter) matching the unified Story Bible.
5. **Priority 5 — QA & Browser Verification**: Run TypeScript checks, production build, and verify all pages, controls, persistence, and responsive breakpoints in a real browser.
