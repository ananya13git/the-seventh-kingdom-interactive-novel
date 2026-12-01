import { Kingdom } from '../../types/story';
import { ART_ASSETS } from '../assets';

export const KINGDOMS: Kingdom[] = [
  {
    id: 'eldoria',
    name: 'Eldoria',
    title: 'Kingdom of Light',
    element: 'Dawnlight & Solar Glass',
    accentColor: '#D4A857',
    secondaryColor: '#563A43',
    ruler: 'King Alaric & Queen Seraphine',
    guardianDragon: 'Solmara, the Dawn-Crowned',
    capital: 'Solspire Citadel',
    mapPosition: { x: 47.8, y: 26 },
    summary:
      'Built upon alabaster cliffs above sunlit valleys, Eldoria governs through solar lanterns, cathedral libraries, and strict royal memory.',
    history:
      'Eldoria emerged from the Concord of Six Crowns as the moral steward of the realm. Its stone spires were quarried from light-bearing limestone said to store noon warmth long after midnight. Yet beneath the gilded halls of Solspire lies an older masonry whose runes belong neither to sun nor stone.',
    magic:
      'Luminary Weaving — channeling refracted starlight and dawn-fire through etched prisms, healing wards, and truth-mirrors.',
    locations: [
      {
        name: 'Solspire Citadel',
        description:
          'A terraced mountain fortress ringed by seven cascading waterfalls and bronze bell towers.',
      },
      {
        name: 'The Lower Vault of Scrolls',
        description:
          'A sealed subterranean archive whose brass doors are locked against all save those bearing silver blood.',
      },
      {
        name: 'The Observatory of the Crescent',
        description:
          'Queen Seraphine’s quiet glass pavilion overlooking the eastern ridge where clouds gather at dusk.',
      },
    ],
    secret:
      'King Alaric swore an oath never to speak of his wife’s true birthplace, believing silence—and the barrier tethered to Seraphine’s heart—was the only shield around their daughter.',
    unlockChapter: 1,
    image: ART_ASSETS.eldoriaCastle,
  },
  {
    id: 'veyrath',
    name: 'Veyrath',
    title: 'Kingdom of Shadows',
    element: 'Moonveil & Obsidian Mist',
    accentColor: '#5C8A93',
    secondaryColor: '#263B40',
    ruler: 'House Draven (Crown Prince Kael)',
    guardianDragon: 'Nocthar, the Night-Sovereign',
    capital: 'Nocturne Bastion',
    mapPosition: { x: 73.8, y: 26 },
    summary:
      'Carved into basalt fjords beneath perpetual silver twilight, Veyrath is feared by outsiders as cold and ruthless, yet it guards truths the sunlit courts dare not keep.',
    history:
      'For three centuries, Eldoria and Veyrath have stood behind frostbitten truce lines. Yet Veyrath’s scholars never burned their pre-Sundering astronomical charts. In their obsidian vaults, the shadow-princes preserved half of the broken compass that once pointed toward the sky.',
    magic:
      'Umbral Bending — stepping between lantern-shadows, silencing sound, and reading echoes left inside darkened stone.',
    locations: [
      {
        name: 'Nocturne Bastion',
        description:
          'A cliffside citadel of dark slate whose bridges gleam with silver-veined iron beneath twin crescent moons.',
      },
      {
        name: 'The Hall of Unspoken Oaths',
        description:
          'An echoing chamber where treaties are inked in dragon-ash that cannot be forged or washed away.',
      },
      {
        name: 'The Raven Spires',
        description:
          'Watchtowers roosted by intelligent Shadow Ravens who carry ciphered parchment across the continent.',
      },
    ],
    secret:
      'House Draven secretly protected the exiled scholars of Aetherion during the purge, binding their heirs with black dragon marks to guard the Seventh Flame.',
    unlockChapter: 4,
    image: ART_ASSETS.veyrathCitadel,
  },
  {
    id: 'sylvaris',
    name: 'Sylvaris',
    title: 'Kingdom of Nature',
    element: 'Ancient Canopy & Living Sap',
    accentColor: '#78918B',
    secondaryColor: '#2D4F43',
    ruler: 'The Elder Council of Silverleaf',
    guardianDragon: 'Thalorien, the Root-Crowned',
    capital: 'Lotharion Grove',
    mapPosition: { x: 22.5, y: 37.5 },
    summary:
      'An ancient forest realm of silver-barked trees, singing streams, elves, moonstags, and talking beasts who remember names long erased from paper.',
    history:
      'Unlike stone kingdoms that rewrite their chronicles with every new king, Sylvaris inscribes history inside tree rings. No axe has touched its heartwood since the First Awakening, and the forest itself shifts its paths to turn away armies carrying iron.',
    magic:
      'Verdant Chorus — communion with root networks, illusion mist, restorative elixirs, and ancient beast-speech.',
    locations: [
      {
        name: 'The Silver Gates',
        description:
          'Twin living archways woven from petrified willow and luminous moss separating mortal roads from the Whispering Wood.',
      },
      {
        name: 'The Hollow of Lanterns',
        description:
          'A twilight clearing where the last surviving fairy light gathers around an unbroken marble well.',
      },
      {
        name: 'Root-Hall of the Elves',
        description:
          'Suspended wooden sanctuaries high above mist-soaked ferns.',
      },
    ],
    secret:
      'The Whispering Wood does not merely grow from soil—its deepest roots drink from falling mist spilled off the hidden islands overhead.',
    unlockChapter: 5,
    image: ART_ASSETS.whisperingForest,
  },
  {
    id: 'aqualis',
    name: 'Aqualis',
    title: 'Kingdom of Water',
    element: 'Tideglass & Abyssal Song',
    accentColor: '#5B8FB9',
    secondaryColor: '#1E3448',
    ruler: 'Arch-Duchess Calista of the Pearl Throne',
    guardianDragon: 'Nerissa, the Tide-Serpent',
    capital: 'Caelum-by-the-Sea',
    mapPosition: { x: 84, y: 56.5 },
    summary:
      'A crescent archipelago of sea-glass palaces, sunken libraries, and pearl harbors where water remembers every reflection it has ever held.',
    history:
      'Aqualis signed the Concord of Six Crowns reluctantly, fearing that what sinks beneath waves might one day rise in wrath. Its divers still recover fragments of porcelain star-charts from the deep trench south of the Mist Isles.',
    magic:
      'Tidal Scrying — shaping currents, calming tempests, and coaxing past images from still mirror-basins.',
    locations: [
      {
        name: 'The Pearl Amphitheater',
        description:
          'A tidal palace half-submerged at high water, lit by bioluminescent coral.',
      },
      {
        name: 'The Mirror Cistern',
        description:
          'An ancient dome where royal scribes stare into motionless saltwater to witness distant storms.',
      },
    ],
    secret:
      'Beneath the deepest trench of Aqualis lies one of the six chained anchor-stones forged to pull Aetherion from memory.',
    unlockChapter: 7,
    image: ART_ASSETS.aqualisKingdom,
  },
  {
    id: 'ignivar',
    name: 'Ignivar',
    title: 'Kingdom of Fire',
    element: 'Volcanic Forge & Phoenix Ash',
    accentColor: '#C86D44',
    secondaryColor: '#4A2318',
    ruler: 'High Marshal Torin Cinderheart',
    guardianDragon: 'Pyraxis, the Furnace-Winged',
    capital: 'Cinderhold',
    mapPosition: { x: 21, y: 72 },
    summary:
      'Forged inside dormant caldera ridges, Ignivar commands master smiths, emberwolves, and phoenix-fire lanterns that never extinguish in storm or snow.',
    history:
      'It was Ignivar’s master smiths who hammered the six celestial locks used to bind Elarion, the Seventh Dragon, beneath Mount Vael-Ash—a deed their descendants remember only as a dark burden passed down in furnace hymns.',
    magic:
      'Pyric Alchemy — tempering star-iron, commanding hearth-fire, and awakening dormant embers inside stone.',
    locations: [
      {
        name: 'The Obsidian Anvil',
        description:
          'A towering volcanic foundry cooled by mountain snowmelt.',
      },
      {
        name: 'Mount Vael-Ash',
        description:
          'The scarred peak beneath whose hollow roots the Seventh Dragon Elarion slumbered for ten centuries.',
      },
    ],
    secret:
      'Only a golden key forged in star-crystal—never touched by mortal bellows—can undo the six locks hammered at Cinderhold.',
    unlockChapter: 8,
    image: ART_ASSETS.ignivarKingdom,
  },
  {
    id: 'aerwyn',
    name: 'Aerwyn',
    title: 'Kingdom of Wind',
    element: 'Gale & Cloud-Spire',
    accentColor: '#9FB6C3',
    secondaryColor: '#364958',
    ruler: 'Sky-Warden Lyra of the Gale',
    guardianDragon: 'Zephyra, the Silver-Plumed',
    capital: 'Highcrest Eyrie',
    mapPosition: { x: 52, y: 53.5 },
    summary:
      'Perched atop needle-thin limestone pillars where cloudwhales drift at eye level, Aerwyn governs winds, celestial navigation, and soaring couriers.',
    history:
      'Aerwyn’s wind-ships once sailed higher than any mortal bird, trading spice and parchment with floating spires in the upper violet clouds. After the Sundering, an invisible storm-wall cut the upper currents off—and within two generations, children were taught no sky-city had ever existed.',
    magic:
      'Aerosong — bending air currents, gliding on woven silk wings, and reading barometric shifts across whole kingdoms.',
    locations: [
      {
        name: 'Highcrest Eyrie',
        description:
          'Stone bridges suspended between jagged peaks above sea-fog.',
      },
      {
        name: 'The Wind-Harp Colonnade',
        description:
          'Hollow stone pillars that sing eerie chords whenever an atmospheric veil weakens.',
      },
    ],
    secret:
      'On clear winter nights, Aerwyn’s tallest bell-ringers still hear faint answering chimes falling from empty sky above the clouds.',
    unlockChapter: 10,
    image: ART_ASSETS.aerwynKingdom,
  },
  {
    id: 'aetherion',
    name: 'Aetherion',
    title: 'Kingdom of Memory',
    element: 'Starlight, Violet Aurora & Living Memory',
    accentColor: '#B4935B',
    secondaryColor: '#4E3B63',
    ruler: 'The Sovereign Line of Veyne (Lost Heir: Aeloria)',
    guardianDragon: 'Elarion, the Seventh Dragon (Witnessed by Elder Aureth)',
    capital: 'The Ivory Crown of Aetherion',
    mapPosition: { x: 53.8, y: 86.5 },
    summary:
      'Erased from maps, treaties, and mortal minds a thousand years ago, Aetherion floats above the storm veil beneath a perpetual violet sky—the birthplace of living memory.',
    history:
      'Before six mortal crowns divided the earth, Aetherion stood as the luminous seventh heart of the world. Its people preserved every song, grief, and triumph in crystalline pools tended by Elarion and witnessed by the ancient golden dragon Aureth. Fearing that absolute memory made rulers accountable for their sins, six kingdoms imprisoned Elarion, exiled the royal house, and cast a forgetting veil over the heavens.',
    magic:
      'Mnemosyne Weaving — storing, healing, or returning memories in golden starlight, and harmonizing all six lesser elements.',
    locations: [
      {
        name: 'The Sky-Bridges of Dawn',
        description:
          'Floating arches of pale stone inlaid with golden runes linking seven celestial islets.',
      },
      {
        name: 'The Well of Remembered Stars',
        description:
          'A basin of liquid violet starlight at the heart of the palace where lost histories shimmer intact.',
      },
    ],
    secret:
      'Aetherion was never destroyed. Queen Seraphine bound part of her own spirit into its protective veil, and passed its golden key and living bloodline to Princess Aeloria.',
    unlockChapter: 13,
    image: ART_ASSETS.aetherionSky,
  },
];
