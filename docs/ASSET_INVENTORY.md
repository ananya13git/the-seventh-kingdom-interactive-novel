# Asset Inventory — The Seventh Kingdom

**Central Manifest:** `src/data/assets.ts` (Vite static ES module imports from `src/assets/images/`)  
**Total High-Resolution Paintings:** 26 JPEG assets (`23.2 MB` total)  
**Secondary Artwork:** Unique bespoke SVG `IlluminatedPlate` compositions and heraldic crests (`src/components/decorations/RoyalOrnaments.tsx`)

---

## 1. Verified Raster Artwork Assets

| Filename | Category | Dimensions | Size | Intended Use & Assignment |
|---|---|---:|---:|---|
| `hero_eldoria_castle_1796120201864.jpg` | Landscapes / Kingdoms | 1376 × 768 | 881 KB | Home Entrance hero backdrop, Eldoria dossier (`kingdomsData`), Chapter 1 (`The Crown of Eldoria`) |
| `veyrath_shadow_citadel_1796123335128.jpg` | Landscapes / Kingdoms | 1376 × 768 | 776 KB | Veyrath dossier (`kingdomsData`), Chapter 10 (`The Promise Beneath the Moon`) |
| `whispering_forest_sanctum_1796120203363.jpg` | Landscapes / Kingdoms | 1376 × 768 | 934 KB | Sylvaris dossier (`kingdomsData`), Chapter 5 (`Beyond the Silver Gates`) |
| `aqualis_sea_kingdom_1796129070072.jpg` | Landscapes / Kingdoms | 1376 × 768 | 927 KB | Aqualis dossier (`kingdomsData` — *Caelum-by-the-Sea*) |
| `ignivar_volcanic_kingdom_1796129070781.jpg` | Landscapes / Kingdoms | 1376 × 768 | 852 KB | Ignivar dossier (`kingdomsData` — *Cinderhold & Mount Vael-Ash*), Chapter 17 (`The War of Forgotten Crowns`) |
| `aerwyn_wind_kingdom_1796129071043.jpg` | Landscapes / Kingdoms | 1376 × 768 | 825 KB | Aerwyn dossier (`kingdomsData` — *Highcrest Eyrie*), Cloudwhales (`BestiaryPage`), Chapter 13 scene 1 |
| `aetheria_sky_kingdom_1796120202171.jpg` | Landscapes / Kingdoms | 1376 × 768 | 848 KB | Aetherion dossier (`kingdomsData`), Prophecy Chronicle III, Chapters 13 scene 2 & 20, Awakening Epilogue |
| `forbidden_library_rotunda_1796123338204.jpg` | Chapter Scenes / Interiors | 1376 × 768 | 1006 KB | Chapter 2 & 3 (`The Forbidden Library` with the ornate Golden Key) |
| `aureth_golden_dragon_1796120203474.jpg` | Dragons / Bestiary | 1376 × 768 | 852 KB | Aureth character illustration, Ancient Dragons bestiary entry, Prophecy Chronicle II, Chapters 8 & 18, Awakening Act I |
| `aeloria_royal_portrait_1796120202945.jpg` | Character Portraits | 896 × 1200 | 881 KB | Princess Aeloria Veyne (`ArchivesPage`), Chapter 3 scene portrait |
| `kael_shadow_portrait_1796120203564.jpg` | Character Portraits | 896 × 1200 | 822 KB | Prince Kael Draven (`ArchivesPage`), Chapter 4 scene portrait |
| `seraphine_royal_portrait_1796123335899.jpg` | Character Portraits | 896 × 1200 | 915 KB | Queen Seraphine (`ArchivesPage`), Chapter 12 (`The Queen Behind the Veil`) |
| `alaric_king_portrait_1796129068297.jpg` | Character Portraits | 896 × 1200 | 857 KB | King Alaric Veyne (`ArchivesPage`), Chapter 16 (`The Night of Seven Bells`) |
| `hollow_king_portrait_1796123336098.jpg` | Character Portraits | 896 × 1200 | 780 KB | The Hollow King / Lord Vaelen (`ArchivesPage`), Chapter 14 (`The Hollow King's Name`) |
| `eldrin_wizard_portrait_1796123337205.jpg` | Character Portraits | 896 × 1200 | 835 KB | Eldrin the Wandering Wizard (`ArchivesPage`), Chapter 6 (`The Fox Who Knew Too Much`) |
| `lumi_fairy_portrait_1796129069346.jpg` | Characters / Bestiary | 896 × 1200 | 1055 KB | Lumi (`ArchivesPage`), Fairies (`BestiaryPage`), Chapter 7 (`The Last Fairy`) |
| `orion_owl_portrait_1796129070067.jpg` | Characters / Bestiary | 896 × 1200 | 998 KB | Orion (`ArchivesPage`), Magical Owls (`BestiaryPage`), Chapter 15 (`The Bloodline of Memory`) |
| `whisper_silver_fox_1796123337530.jpg` | Characters / Bestiary | 1200 × 896 | 1015 KB | Whisper character dossier (`ArchivesPage`), Talking Foxes (`BestiaryPage`), Chapter 6 |
| `phoenix_caldera_creature_1796130100017.jpg` | Bestiary Creatures | 1200 × 896 | 994 KB | Phoenixes (`BestiaryPage`) |
| `moonstag_forest_creature_1796130100693.jpg` | Bestiary Creatures | 1200 × 896 | 1031 KB | Moonstags (`BestiaryPage`) |
| `emberwolf_ridge_creature_1796130101968.jpg` | Bestiary Creatures | 1200 × 896 | 953 KB | Emberwolves (`BestiaryPage`) |
| `shadow_raven_creature_1796130101912.jpg` | Bestiary / Chapters | 1200 × 896 | 807 KB | Shadow Ravens (`BestiaryPage`), Chapter 9 (`A Prince of Two Worlds`) |
| `stone_giant_creature_1796130103714.jpg` | Bestiary Creatures | 1200 × 896 | 934 KB | Stone Giants (`BestiaryPage`) |
| `star_unicorn_creature_1796130102978.jpg` | Bestiary Creatures | 1200 × 896 | 925 KB | Star Unicorns (`BestiaryPage`) |
| `unicorn_forest_creature_1796130979877.jpg` | Bestiary Creatures | 1200 × 896 | 1060 KB | Unicorns (`BestiaryPage`) |
| `sylvaris_elf_creature_1796130982054.jpg` | Bestiary Creatures | 1200 × 896 | 995 KB | Sylvaris Elves (`BestiaryPage`) |

---

## 2. Vector & Ornamental Assets

- `public/favicon.svg` — Royal crescent-and-star SVG favicon.
- `src/components/decorations/RoyalOrnaments.tsx`:
  - `RoyalEmblem` — Star-and-crescent insignia of Aetherion.
  - `KingdomCrest` — Seven distinct heraldic SVG crests (Eldoria, Veyrath, Sylvaris, Aqualis, Ignivar, Aerwyn, Aetherion).
  - `WaxSeal` — Burgundy, antique gold, and mystic teal wax seals for *The Forgotten Truth*.
  - `IlluminatedPlate` — Bespoke geometric & botanical celestial archival plates used for secondary Bestiary entries without individual raster paintings.
- `src/components/kingdoms/InteractiveRealmMap.tsx` — Interactive Seven Kingdoms cartographic atlas rendered over `/public/assets/aistudio/image_20cc66f4.png` (`1672 × 941`) with aligned kingdom hotspots and Aetherion veil toggle.

---

## 3. Coverage & Secondary Illustrated Plates

- **Characters:** **10 / 10** (`100%`) rendered with dedicated raster paintings (`aeloria`, `kael`, `seraphine`, `alaric`, `aureth`, `eldrin`, `lumi`, `whisper`, `orion`, `hollow-king`).
- **Seven Kingdoms:** **7 / 7** (`100%`) rendered with dedicated 16:9 landscape paintings (`eldoria`, `veyrath`, `sylvaris`, `aqualis`, `ignivar`, `aerwyn`, `aetherion`).
- **Bestiary Creatures:** **13 / 13** (`100%`) rendered with high-resolution raster paintings (`Ancient Dragons`, `Phoenixes`, `Unicorns`, `Emberwolves`, `Moonstags`, `Cloudwhales`, `Talking Foxes`, `Magical Owls`, `Fairies`, `Sylvaris Elves`, `Stone Giants`, `Shadow Ravens`, `Star Unicorns`).
