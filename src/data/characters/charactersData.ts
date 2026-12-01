import { Character } from '../../types/story';
import { ART_ASSETS } from '../assets';

export const CHARACTERS: Character[] = [
  {
    id: 'aeloria',
    name: 'Princess Aeloria Veyne',
    title: 'Crown Princess of Eldoria · Last Heir of Aetherion',
    age: '21',
    kingdom: 'Eldoria & Aetherion',
    kingdomId: 'eldoria',
    roleSummary:
      'A scholar-princess haunted by dreams of floating ivory towers beneath a violet sky, destined to awaken the Seventh Dragon.',
    personality: ['Intelligent', 'Curious', 'Compassionate', 'Stubborn'],
    appearance:
      'Long dark flowing hair, luminous emerald eyes, and a delicate silver crescent birthmark below her left temple that glows faintly near ancient magic.',
    abilities: [
      'Memory Resonance — able to sense echoes of forgotten history inside relics and stone.',
      'Bearer of the Golden Key — the only bloodline capable of unlocking the Six-Seal Covenant.',
      'Luminary Focus — gifted in Eldorian prism wards, though her gift burns violet and gold.',
    ],
    relationships: [
      { name: 'Prince Kael Draven', relation: 'Forbidden love and sworn ally across enemy crowns' },
      { name: 'Queen Seraphine', relation: 'Beloved mother who anchored the barrier to save her life' },
      { name: 'King Alaric', relation: 'Protective father torn between duty and truth' },
      { name: 'Whisper & Lumi', relation: 'Loyal companions through the Whispering Wood' },
    ],
    backstory:
      'Raised behind the sunlit walls of Solspire Citadel, Aeloria was forbidden from entering the Lower Vaults or asking why her silver crescent birthmark matched no Eldorian heraldry. On the eve of her twenty-first winter, she discovered an ornate golden key hidden inside a false velvet compartment of her mother’s jewellery box—beginning a journey that would shatter six thrones.',
    secrets: [
      {
        title: 'The Violet Dreams',
        text: 'Aeloria’s recurring nightmares of a sky-kingdom are ancestral memories leaking through the crumbling barrier maintained by her mother.',
        unlockChapter: 3,
      },
      {
        title: 'The Blood of the Seventh',
        text: 'Her mother Seraphine is the exiled princess of Aetherion, making Aeloria the rightful heir of the hidden seventh realm.',
        unlockChapter: 12,
      },
      {
        title: 'The Price of Awakening',
        text: 'To break the Hollow King’s spell and awaken Elarion, Aeloria must surrender every memory of her own—even her memory of Kael.',
        unlockChapter: 19,
      },
    ],
    portraitImage: ART_ASSETS.aeloriaPortrait,
    motif: 'crescent',
    accentColor: '#D4A857',
  },
  {
    id: 'kael',
    name: 'Prince Kael Draven',
    title: 'Crown Heir of Veyrath',
    age: '24',
    kingdom: 'Veyrath',
    kingdomId: 'veyrath',
    roleSummary:
      'A guarded, sharp-tongued shadow-prince raised among spies and frostbound towers, carrying an oath older than the enmity between crowns.',
    personality: ['Reserved', 'Sarcastic', 'Intelligent', 'Protective'],
    appearance:
      'Dark windswept hair, piercing silver-grey eyes, dark teal-and-obsidian traveling coats, and an intricate black dragon tattoo etched over his collarbone.',
    abilities: [
      'Umbral Step — slipping seamlessly along shadows and concealing companions in mist.',
      'Blade of Nocturne — trained from boyhood in dual-curved shadow-steel.',
      'Cipher-Tongue — fluent in pre-Sundering Draconic script.',
    ],
    relationships: [
      { name: 'Princess Aeloria Veyne', relation: 'The daughter of light he swore never to betray' },
      { name: 'Orion', relation: 'Childhood tutor and keeper of his house’s secret ledger' },
      { name: 'The Hollow King', relation: 'Bitter adversary hunting the bloodline of Aetherion' },
    ],
    backstory:
      'To the realm, Kael Draven is the cold heir of a feared shadow kingdom. Yet in private, he spent years deciphering his late mother’s hidden journals—discovering that House Draven had silently sheltered Aetherion’s last relics for a thousand years, waiting for the bearer of the silver crescent and the golden key.',
    secrets: [
      {
        title: 'The Midnight Infiltration',
        text: 'Kael did not break into Eldoria’s Forbidden Library to steal weapons; he came to safeguard the missing half of the star-map before the Hollow King’s agents found it.',
        unlockChapter: 4,
      },
      {
        title: 'The Oath of House Draven',
        text: 'The black dragon tattoo on Kael’s skin is a blood-oath binding him to protect the Seventh Heir, even at the cost of his own throne.',
        unlockChapter: 9,
      },
      {
        title: 'Seven Years of Vigil',
        text: 'After Aeloria loses her memories in the Awakening, Kael stays gently beside her for seven years without ever forcing her to remember who he was.',
        unlockChapter: 20,
      },
    ],
    portraitImage: ART_ASSETS.kaelPortrait,
    motif: 'shadow-dragon',
    accentColor: '#5C8A93',
  },
  {
    id: 'seraphine',
    name: 'Queen Seraphine',
    title: 'Queen Consort of Eldoria · Exiled Princess of Aetherion',
    age: '46',
    kingdom: 'Eldoria',
    kingdomId: 'eldoria',
    roleSummary:
      'A serene, sorrowful queen who surrendered her crown, her sky, and part of her own life-force to keep Aetherion’s barrier intact.',
    personality: ['Selfless', 'Wise', 'Quietly Brave', 'Enduring'],
    appearance:
      'Silver-streaked dark hair, calm amber-green eyes, and a veil of pale twilight silk covering a scarred silver crescent mark.',
    abilities: [
      'Barrier Anchor — sustaining the living veil that shields Aetherion and conceals Aeloria’s bloodline.',
      'Star-Script Calligraphy — writing letters whose ink appears only under moonlight.',
    ],
    relationships: [
      { name: 'Princess Aeloria Veyne', relation: 'Her daughter and final hope' },
      { name: 'King Alaric', relation: 'Husband who married her knowing the peril of her name' },
      { name: 'The Hollow King', relation: 'Her father, Lord Vaelen, lost to grief and obsession' },
    ],
    backstory:
      'Born above the clouds as the princess of Aetherion, Seraphine fled downward when her father succumbed to grief after her mother’s death. She married Alaric to shelter her unborn child, hid the golden key inside her carved jewellery box, and later bound part of her spirit into Aetherion’s barrier when her father hunted them—remaining tethered between worlds rather than truly dead or free.',
    secrets: [
      {
        title: 'The Barrier Tether',
        text: 'Seraphine did not merely vanish from Aetherion; she bound half her own life-light into the Veil-Seal so the Hollow King could never trace Aeloria through her blood.',
        unlockChapter: 12,
      },
      {
        title: 'Daughter of the Hollow King',
        text: 'The feared Hollow King is Seraphine’s own father—Lord Vaelen, who once loved Aetherion more fiercely than any mortal.',
        unlockChapter: 14,
      },
    ],
    portraitImage: ART_ASSETS.seraphinePortrait,
    motif: 'veil-crown',
    accentColor: '#9C6F7B',
  },
  {
    id: 'alaric',
    name: 'King Alaric Veyne',
    title: 'Sovereign of Eldoria',
    age: '51',
    kingdom: 'Eldoria',
    kingdomId: 'eldoria',
    roleSummary:
      'A weary, principled monarch torn between preserving fragile peace among six suspicious crowns and protecting the truth his wife entrusted to him.',
    personality: ['Stoic', 'Burdened', 'Honorable', 'Fiercely Protective'],
    appearance:
      'Broad-shouldered with silvering beard, sun-weathered features, and a heavy bronze-and-gold circlet.',
    abilities: [
      'Royal Sovereign Ward — commands the solar bells and defensive barriers of Solspire.',
      'Master Diplomat — held six rival kingdoms back from war for two decades.',
    ],
    relationships: [
      { name: 'Queen Seraphine', relation: 'Wife whose secret he guarded with twenty years of silence' },
      { name: 'Princess Aeloria Veyne', relation: 'Daughter whose curiosity terrifies and humbles him' },
    ],
    backstory:
      'Alaric inherited a crown stained by an ancient sin his ancestors dared not record. Knowing far more about Aetherion’s disappearance than he ever allowed his ministers to guess, he sealed the lower libraries and held six suspicious courts at bay so Seraphine and Aeloria might survive.',
    secrets: [
      {
        title: 'The Silent Truce',
        text: 'Alaric knew Veyrath’s royal family guarded the second half of the sky-map and secretly delayed border raids to buy Kael and Aeloria time.',
        unlockChapter: 11,
      },
    ],
    portraitImage: ART_ASSETS.alaricPortrait,
    motif: 'sun-sword',
    accentColor: '#B4935B',
  },
  {
    id: 'aureth',
    name: 'Aureth',
    title: 'The Ancient Golden Dragon · Elder Witness of Aetherion',
    age: 'Immortal (Over 3,000 Years)',
    kingdom: 'Aetherion',
    kingdomId: 'aetherion',
    roleSummary:
      'An ancient golden dragon who survived outside the six iron seals, remembers Aetherion intact, and recognizes Aeloria’s bloodline upon sight.',
    personality: ['Ancient', 'Compassionate', 'Melancholic', 'Sovereign'],
    appearance:
      'Colossal wings of burnished antique gold, rune-etched horns, and deep amber eyes reflecting vanished constellations.',
    abilities: [
      'Breath of Remembrance — golden flame that preserves and restores surrendered memories without harming flesh.',
      'Bloodline Recognition — instantly knows every true heir of Aetherion.',
    ],
    relationships: [
      { name: 'Elarion', relation: 'The bound Seventh Guardian Dragon beneath Mount Vael-Ash' },
      { name: 'Princess Aeloria Veyne', relation: 'Chosen heir whose memories he safeguards for seven years' },
      { name: 'Lumi', relation: 'Tiny fairy friend who kept watch near the sanctuary' },
    ],
    backstory:
      'When the six mortal rulers bound Aetherion’s guardian dragon Elarion beneath Mount Vael-Ash, elder golden Aureth escaped into high mountain sanctuaries above the cloud-line. For a millennium he remembered Aetherion’s songs alone—until Aeloria’s golden key called him down to guide her toward the Seventh Seal.',
    secrets: [
      {
        title: 'The Keeper of Two Futures',
        text: 'Aureth held Aeloria’s sacrificed memories safely inside a single golden tear for seven years until her heart was ready to bear them again.',
        unlockChapter: 20,
      },
    ],
    portraitImage: ART_ASSETS.aurethDragon,
    motif: 'golden-wyrm',
    accentColor: '#D4A857',
  },
  {
    id: 'eldrin',
    name: 'Eldrin',
    title: 'The Wandering Wizard',
    age: 'Appears 68 (True Age Unknown)',
    kingdom: 'All Realms',
    kingdomId: 'sylvaris',
    roleSummary:
      'An eccentric, lantern-bearing archmage with a veiled past who walks forgotten roads between kingdoms, trading riddles for forgotten history.',
    personality: ['Playful', 'Cryptic', 'Deeply Kind', 'Watchful'],
    appearance:
      'Weathered midnight-blue robes stitched with star-thread, silver beard, and an oak staff crowned with a drifting prism lantern.',
    abilities: [
      'Starlight Cartography — tracing invisible ley lines left by vanished cities.',
      'Lantern Wards — shielding travelers from shadow-hunters and memory storms.',
    ],
    relationships: [
      { name: 'Aeloria & Kael', relation: 'Reluctant mentor guiding them toward Mount Vael-Ash' },
      { name: 'Orion', relation: 'Old friend who constantly argues with him about punctuality' },
    ],
    backstory:
      'Once a sworn archivist of Aetherion before the clouds closed, Eldrin escaped downward during the Sundering carrying a fragment of the sky’s star-lantern. For centuries he walked between six realms quietly ensuring that the rightful heirs would find one another.',
    secrets: [
      {
        title: 'The Architect of the False Tray',
        text: 'Eldrin himself crafted the concealed velvet compartment inside Queen Seraphine’s jewellery box so the golden key would reveal itself on Aeloria’s twenty-first winter.',
        unlockChapter: 6,
      },
    ],
    portraitImage: ART_ASSETS.eldrinPortrait,
    motif: 'staff-star',
    accentColor: '#78918B',
  },
  {
    id: 'lumi',
    name: 'Lumi',
    title: 'The Last Fairy of Aetherion',
    age: '412',
    kingdom: 'Aetherion & Sylvaris',
    kingdomId: 'aetherion',
    roleSummary:
      'A tiny luminous spirit carrying the last spark of Aetherion’s starlight—knowing every spell she casts steals a fragment of her own memories.',
    personality: ['Fierce', 'Loyal', 'Selfless', 'Tender-Hearted'],
    appearance:
      'Hand-sized with iridescent violet-and-gold wings, mossy silver tunic, and lantern-bright eyes.',
    abilities: [
      'Pollen of Truth — reveals invisible ink, concealed doors, and forged illusions (at the cost of personal memory).',
      'Aether-Spark — capable of parting storm-veils and rekindling dormant dragon-runes.',
    ],
    relationships: [
      { name: 'Whisper', relation: 'Constant sparring partner in sarcasm and survival' },
      { name: 'Aureth', relation: 'Ancient golden dragon whose songs kept her hope alive' },
    ],
    backstory:
      'When Aetherion vanished above the clouds, most fairies faded into starlight. Lumi survived in Sylvaris’s Hollow of Lanterns, guarding the mirror-well even though every flicker of magic she spent erased another childhood face from her mind.',
    secrets: [
      {
        title: 'The Fading Price of Wings',
        text: 'Each time Lumi casts her star-dust to shield Aeloria and Kael, she willingly forfeits another memory of her vanished sisters—trusting Aetherion’s return will heal her.',
        unlockChapter: 7,
      },
    ],
    portraitImage: ART_ASSETS.lumiPortrait,
    motif: 'prism-wing',
    accentColor: '#A78BFA',
  },
  {
    id: 'whisper',
    name: 'Whisper',
    title: 'The Talking Fox of the Silver Gates',
    age: '19',
    kingdom: 'Sylvaris',
    kingdomId: 'sylvaris',
    roleSummary:
      'A silver-white fox blessed with human speech, razor-sharp wit, and an uncanny instinct for royal trouble.',
    personality: ['Sarcastic', 'Observant', 'Secretly Affectionate', 'Cunning'],
    appearance:
      'Sleek frost-silver coat tipped with charcoal ears and a plumed tail that glows faintly in moonlight.',
    abilities: [
      'Pathfinder’s Nose — tracks hidden portals, enchanted ink, and bloodline scents.',
      'Voice of the Wood — speaks all mortal tongues and mocks most of them.',
    ],
    relationships: [
      { name: 'Princess Aeloria Veyne', relation: 'Swore himself as her self-appointed bodyguard and critic' },
      { name: 'Lumi', relation: 'Bickering best friend whose forgotten names he quietly remembers for her' },
    ],
    backstory:
      'Born beneath a blood-moon eclipse near the Silver Gates, Whisper drank from the stream fed by falling mist from Aetherion—granting him speech and an inability to keep his opinions to himself.',
    secrets: [
      {
        title: 'The Messenger’s Coat',
        text: 'Whisper once carried secret letters between Queen Seraphine and Veyrath before the border froze shut.',
        unlockChapter: 6,
      },
    ],
    portraitImage: ART_ASSETS.whisperFox,
    motif: 'silver-fox',
    accentColor: '#CBD5E1',
  },
  {
    id: 'orion',
    name: 'Orion',
    title: 'Keeper of Secrets · Ancient Talking Owl',
    age: 'Over 600 Years',
    kingdom: 'Veyrath & Aerwyn',
    kingdomId: 'veyrath',
    roleSummary:
      'A scholarly great horned owl etched with bronze astrolabe rings who guards Veyrath’s forbidden ledgers.',
    personality: ['Scholarly', 'Dryly Humorous', 'Impartial', 'Steadfast'],
    appearance:
      'Snow-and-slate plumage, amber spectacles perched on an obsidian beak, and tiny silver key-rings around one talon.',
    abilities: [
      'Total Recall — remembers every treaty, cipher, and spoken oath he has ever heard.',
      'Night-Sight — pierces illusion veils and shadow-magic.',
    ],
    relationships: [
      { name: 'Prince Kael Draven', relation: 'Raised and educated Kael in secret history' },
      { name: 'Eldrin', relation: 'Centuries-old correspondent' },
    ],
    backstory:
      'Orion served as archivist to the last Sky-Wardens before descending to Nocturne Bastion to preserve Veyrath’s forbidden half of Aetherion’s chronicles.',
    secrets: [
      {
        title: 'The Dual Ledger',
        text: 'Orion personally hid the true genealogy connecting Princess Aeloria to Lord Vaelen inside Kael’s private study.',
        unlockChapter: 15,
      },
    ],
    portraitImage: ART_ASSETS.orionPortrait,
    motif: 'clockwork-owl',
    accentColor: '#B4935B',
  },
  {
    id: 'hollow-king',
    name: 'The Hollow King',
    title: 'Lord Vaelen · Former Protector of Aetherion',
    age: 'Unaging (Over 1,000 Years)',
    kingdom: 'The Void Veil',
    kingdomId: 'aetherion',
    roleSummary:
      'A tragic, terrifying sovereign clad in crown-forged ash who seeks to steal all painful memories from the world—at the cost of erasing love itself.',
    personality: ['Grief-Stricken', 'Implacable', 'Tragic', 'Authoritative'],
    appearance:
      'Tall figure draped in tattered twilight velvet and silver-ash armor, wearing a cracked ivory mask where starlight flickers inside hollow eyes.',
    abilities: [
      'Memory Siphon — extracts sorrow, names, and history from living minds and cities.',
      'Crown of Ash — commands shadow-wraiths born from erased regrets.',
    ],
    relationships: [
      { name: 'Queen Seraphine', relation: 'His estranged daughter' },
      { name: 'Princess Aeloria Veyne', relation: 'His granddaughter, whose existence he never foresaw' },
    ],
    backstory:
      'Once known as Lord Vaelen, the noblest Royal Protector of Aetherion, he witnessed the six kingdoms betray his homeland and lost his beloved wife Elowen during the Sundering. Consumed by grief too heavy to survive, he swore to cure the entire world of suffering by erasing painful memory altogether.',
    secrets: [
      {
        title: 'A Grandfather’s Name',
        text: 'He is Queen Seraphine’s father and Aeloria’s grandfather. Beneath the ash mask beats a broken mortal heart.',
        unlockChapter: 14,
      },
      {
        title: 'The Final Apology',
        text: 'In his final breath as the Seventh Flame breaks his curse, Vaelen remembers his daughter’s name and whispers an apology before fading into starlight.',
        unlockChapter: 19,
      },
    ],
    portraitImage: ART_ASSETS.hollowKingPortrait,
    motif: 'hollow-mask',
    accentColor: '#7E5A68',
  },
];
