import { ProphecySection, SecretDocument } from '../../types/story';
import { ART_ASSETS } from '../assets';

export const CENTRAL_PROPHECY =
  'When the daughter of light loves the son of shadow, the seventh flame shall awaken. Six crowns shall tremble, and the world shall remember its forgotten sin.';

export const PROPHECY_SECTIONS: ProphecySection[] = [
  {
    id: 'world-before',
    roman: 'I',
    title: 'The World Before the Kingdoms',
    subtitle: 'Of Starlight, Unbroken Sky & Unwritten Stone',
    paragraphs: [
      'Before borders were carved into mountain passes or crowns were weighed against iron, the world breathed as one undivided expanse beneath a violet twilight sky. Rivers ran without tollgates; forests stretched from frost-rim to coral sea without a single banner claimed over their canopies.',
      'In that first age, memory was not fragile parchment that rotted in damp cellars. Every song sung by early mortals lingered in the upper air like warm lantern-smoke, gathered into living pools of starlight so nothing loved could ever be truly lost.',
    ],
  },
  {
    id: 'seven-dragons',
    roman: 'II',
    title: 'The Arrival of the Dragons',
    subtitle: 'Bearers of the Elemental Pillars',
    paragraphs: [
      'From the cradle of the first aurora descended seven great guardian dragons, each carrying an aspect of creation: Solmara of Light, Nocthar of Shadow, Thalorien of Nature, Nerissa of Water, Pyraxis of Fire, Zephyra of Wind—and Elarion, Keeper of Memory. Beside them flew elder golden Aureth, eldest witness of the sky.',
      'Six dragons settled among the valleys, oceans, peaks, and woods below. Elarion lifted an expanse of pale ivory stone above the clouds, weaving the histories of all six realms into crystal wells while Aureth kept watch over the sky-bridges.',
    ],
    image: ART_ASSETS.aurethDragon,
    imageCaption: 'Fig. I — Aureth, the Ancient Golden Dragon, Elder Witness of Aetherion.',
  },
  {
    id: 'seven-kingdoms',
    roman: 'III',
    title: 'The Creation of Seven Kingdoms',
    subtitle: 'Six Anchored in Earth, One Crowned in Cloud',
    paragraphs: [
      'Around each guardian grew a civilization shaped by its dragon’s gift. Eldoria raised alabaster towers toward dawn; Veyrath carved basalt citadels along silver fjords; Sylvaris wove living halls into ancient silverleaf; Aqualis built pearl amphitheaters above tidal mirrors; Ignivar lit volcanic forges; and Aerwyn bridged needle-spires across the gale.',
      'Above them all, connected by shimmering sky-bridges and cloud-currents, floated Aetherion—the Seventh Kingdom, library of the realm and sanctuary of peace where ambassadors from every crown met beneath violet stars.',
    ],
    image: ART_ASSETS.aetherionSky,
    imageCaption: 'Fig. II — The Ivory Spires of Aetherion before the Great Forgetting.',
  },
  {
    id: 'royal-families',
    roman: 'IV',
    title: 'The Rise of the Royal Families',
    subtitle: 'Ambition, Silver Blood & Secret Covenants',
    paragraphs: [
      'As centuries turned, mortal kings grew weary of Aetherion’s quiet witness. For while Elarion lived free and Aetherion’s wells shimmered intact, no ruler could rewrite history to flatter his house. Every broken treaty, every unjust war, and every hidden cruelty remained clearly reflected in the crystal basins of the Seventh Realm.',
      'In secret chambers beneath six capitals, monarchs forged a dark covenant. Only one house among the six—House Draven of Veyrath—refused in silence, secretly binding itself to preserve a hidden fragment of the truth even as its neighbors raised iron.',
    ],
  },
  {
    id: 'disappearance',
    roman: 'V',
    title: 'The Disappearance of Aetherion',
    subtitle: 'The Night Six Crowns Struck the Sky',
    paragraphs: [
      'On a moonless solstice a thousand years ago, six armies struck the sky-bridges while Ignivar’s smiths raised chains forged from cold star-iron. Elarion was dragged into slumber beneath Mount Vael-Ash, sealed behind six elemental locks while elder Aureth escaped into high sanctuary peaks. A vast forgetting veil swept across the heavens, severing Aetherion behind storms no ship could cross.',
      'By morning, mortals woke with aching temples and empty histories. Maps showed only six kingdoms. Children asked why the birds circled empty clouds, and their elders had no words left to explain. Only a handful of exiles—and one broken protector consumed by grief—remembered what had been stolen.',
    ],
  },
  {
    id: 'prophecy-verse',
    roman: 'VI',
    title: 'The Ancient Prophecy',
    subtitle: 'Carved Upon the Seventh Seal Before Dawn Failed',
    paragraphs: [
      'Before the storm-veil closed forever, Aetherion’s last seer etched a single warning across the golden collar of the imprisoned Seventh Dragon—a prophecy whispered in secret nurseries of Veyrath and hidden inside a golden key in Eldoria for ten long centuries:',
    ],
  },
];

export const SECRET_DOCUMENTS: SecretDocument[] = [
  {
    id: 'doc-seraphine-letter',
    category: "Queen Seraphine's Letters",
    title: 'Letter Concealed Inside the Carved Jewellery Box',
    author: 'Queen Seraphine of Eldoria',
    era: 'Written on Aeloria’s Twelfth Winter',
    sealColor: 'burgundy',
    sealInitial: 'S',
    unlockChapter: 1,
    preamble: 'Folded beneath the false velvet tray beside the ornate golden key in Queen Seraphine’s cedar box.',
    body: [
      'My dearest daughter,',
      'If your fingers ever lift the velvet tray and find this golden key, then the quiet years I bought for you by anchoring my spirit to the veil have come to an end. Forgive your father for the locked doors, and forgive me for every question I answered with a gentle turn of my face.',
      'Your silver crescent is no blemish of chance. It is the sky-mark of a home whose name no map below the clouds dares print. Dream of the violet spires without fear, little star—for they dream of you too.',
    ],
    signature: 'Ever yours behind the veil, Mother',
    hiddenClueTitle: 'Watermarked Marginalia',
    hiddenClueText:
      'Held toward candlelight, ink appears between the lines: "Seek the fox at the Silver Gates, and trust the shadow-prince whose collar bears the black wyrm."',
  },
  {
    id: 'doc-prophecy-folio',
    category: 'Ancient Prophecy',
    title: 'Unredacted Folio of the Seventh Flame',
    author: 'High Seeress Lyra of Aetherion',
    era: 'Solstice of the Sundering (Year 0)',
    sealColor: 'gold',
    sealInitial: 'VII',
    unlockChapter: 3,
    preamble: 'A charred vellum sheet preserved inside the Forbidden Library behind a false astronomy volume.',
    body: [
      'Let it be known to whichever heir outlives the forgetting:',
      '"When the daughter of light loves the son of shadow, the seventh flame shall awaken. Six crowns shall tremble, and the world shall remember its forgotten sin."',
      'Yet the seers who came after me omitted the final stanza, fearing its price: the Seventh Flame asks not for blood spilled in anger, but for memory freely surrendered—while elder golden Aureth waits above the ridge to witness who gives it.',
    ],
    signature: 'Inscribed while the sky-bridges fell',
    hiddenClueTitle: 'Runic Acrostic Revealed',
    hiddenClueText:
      'The gilded capitals along the margin spell: "ELARION SLEEPS BENEATH ASH; AURETH REMEMBERS THE SKY."',
  },
  {
    id: 'doc-royal-lineage',
    category: 'Royal Family Records',
    title: 'The True Genealogy of House Veyne',
    author: 'Orion, Keeper of Secrets',
    era: 'Compiled Under Seal of Nocturne Bastion',
    sealColor: 'teal',
    sealInitial: 'O',
    unlockChapter: 5,
    preamble: 'A dual-ink ledger cross-referencing Eldorian royal births against exiled Aetherion nobility.',
    body: [
      'Official Eldorian Court Register: Lady Seraphine of the Eastern Reach wed King Alaric Veyne in the Year of Silver Frost.',
      'True Lineage Entry: Seraphine, daughter of Lord Vaelen (Royal Protector of Aetherion) and Lady Elowen of the Ivory Spire. Born beneath the violet sky before the final veil sealed.',
      'Heir Apparent: Princess Aeloria Veyne, bearing the unbroken Crescent Mark of the Seventh Crown.',
    ],
    signature: 'Attested by Talon & Oath — Orion',
    hiddenClueTitle: 'Ciphered Footnote',
    hiddenClueText:
      'Under Orion’s talon-stamp: "Lord Vaelen survived the fall. Grief hollowed him. Do not mistake the mask for a stranger."',
  },
  {
    id: 'doc-dragon-inscriptions',
    category: 'Dragon Inscriptions',
    title: 'Rubbing of the Six-Seal Covenant',
    author: 'Transcribed by Master Eldrin',
    era: 'Mount Vael-Ash Cavern Threshold',
    sealColor: 'gold',
    sealInitial: 'E',
    unlockChapter: 8,
    preamble: 'Charcoal rubbing lifted from the six iron pillars encircling Elarion’s mountain prison.',
    body: [
      'First Lock of Eldoria: Bound in pride that feared its own reflection.',
      'Second Lock of Veyrath: Forged in silent sorrow—and secretly left hollow from within by House Draven.',
      'Third Lock of Sylvaris: Grown in living roots that weep to release him.',
      'Fourth, Fifth, and Sixth Locks of Tide, Forge, and Gale: Held together only while mortals choose comfort over truth.',
    ],
    signature: 'Copied by lantern-light — Eldrin',
    hiddenClueTitle: 'Golden Ash Resonance',
    hiddenClueText:
      'Notice the second seal: Veyrath never truly locked its iron key. House Draven forged a hollow latch so the bearer of the golden key might one day pass.',
  },
  {
    id: 'doc-forbidden-spells',
    category: 'Forbidden Spells',
    title: 'The Liturgy of Severed Memory',
    author: 'Attributed to the Hollow King',
    era: 'Recovered Fragment from the Shadow Watch',
    sealColor: 'burgundy',
    sealInitial: 'V',
    unlockChapter: 13,
    preamble: 'A cold, ink-darkened scroll radiating faint winter chill.',
    body: [
      'To spare a grieving heart, one must pluck the thorn of yesterday from its roots. Yet every joy grows tangled around the same stone as sorrow.',
      'Let the Crown of Ash gather spoken names, tear-stained oaths, and battlefield cries into a single chalice of silence. When six realms forget why they wept, they shall war no more—nor remember whom they loved.',
    ],
    signature: 'V. — Protector No Longer',
    hiddenClueTitle: 'Trembling Hand Correction',
    hiddenClueText:
      'In the corner, scratched fiercely out yet still legible: "Forgive me, Elowen. I only wished to stop hurting."',
  },
  {
    id: 'doc-aetherion-accounts',
    category: 'Historical Accounts of Aetherion',
    title: 'Chronicle of the Floating Gardens',
    author: 'Archivist Merian of the Sky-Bridge',
    era: 'Pre-Sundering Era',
    sealColor: 'gold',
    sealInitial: 'Æ',
    unlockChapter: 15,
    preamble: 'Preserved inside a sealed glass tube carried across generations by Lumi’s kin.',
    body: [
      'In Aetherion, no lantern burned oil; our bridges glowed from memory-stone warmed by kind deeds spoken aloud. Star unicorns grazed beside ivory waterfalls that poured softly into the cloud-ocean below.',
      'Visitors from Eldoria and Veyrath walked side by side across the Bridge of Stars, marveling that light and shadow belonged to the same twilight hour.',
    ],
    signature: 'Archived in the Well of Stars',
    hiddenClueTitle: 'Starlight Reveal',
    hiddenClueText:
      'Where twilight meets dawn, the veil thins: "All seven kingdoms were meant to share one sky, never six crowns against one."',
  },
  {
    id: 'doc-secret-correspondence',
    category: 'Secret Correspondence',
    title: 'Pact of Midnight & Dawn',
    author: 'Prince Kael Draven & King Alaric',
    era: 'Delivered Three Nights Before the Siege',
    sealColor: 'teal',
    sealInitial: 'K',
    unlockChapter: 17,
    preamble: 'Carried across closed borders by a wounded Shadow Raven.',
    body: [
      'Your Majesty,',
      'Our crowns have staged border skirmishes for thirty winters to satisfy suspicious lords. Yet I write not as Veyrath’s heir, nor you as Eldoria’s king, but as two men sworn to guard the same woman’s daughter.',
      'Should I fall beneath Mount Vael-Ash, let Eldoria’s gates open to the sky—and tell Aeloria I kept my word.',
    ],
    signature: 'Kael Draven, Oath-Bound',
    hiddenClueTitle: 'Unbroken Seal Note',
    hiddenClueText:
      'King Alaric wrote three words across the back in gold ink: "Bring her home."',
  },
];
