export type KingdomId =
  | 'eldoria'
  | 'veyrath'
  | 'sylvaris'
  | 'aqualis'
  | 'ignivar'
  | 'aerwyn'
  | 'aetherion';

export interface Kingdom {
  id: KingdomId;
  name: string;
  title: string;
  element: string;
  accentColor: string;
  secondaryColor: string;
  ruler: string;
  guardianDragon: string;
  capital: string;
  mapPosition: { x: number; y: number };
  summary: string;
  history: string;
  magic: string;
  locations: { name: string; description: string }[];
  secret: string;
  unlockChapter: number;
  image?: string;
}

export interface CharacterSecret {
  title: string;
  text: string;
  unlockChapter: number;
}

export interface Character {
  id: string;
  name: string;
  title: string;
  age: string;
  kingdom: string;
  kingdomId: KingdomId;
  roleSummary: string;
  personality: string[];
  appearance: string;
  abilities: string[];
  relationships: { name: string; relation: string }[];
  backstory: string;
  secrets: CharacterSecret[];
  portraitImage?: string;
  motif:
    | 'crescent'
    | 'shadow-dragon'
    | 'veil-crown'
    | 'sun-sword'
    | 'golden-wyrm'
    | 'staff-star'
    | 'prism-wing'
    | 'silver-fox'
    | 'clockwork-owl'
    | 'hollow-mask';
  accentColor: string;
}

export type CreatureCategory =
  | 'All'
  | 'Dragons & Sky'
  | 'Woodland Spirits'
  | 'Royal Companions'
  | 'Ancient Guardians';

export interface Creature {
  id: string;
  name: string;
  species: string;
  category: Exclude<CreatureCategory, 'All'>;
  habitat: string;
  rarity: string;
  abilities: string[];
  personality: string;
  history: string;
  motif:
    | 'dragon'
    | 'phoenix'
    | 'unicorn'
    | 'emberwolf'
    | 'moonstag'
    | 'cloudwhale'
    | 'fox'
    | 'owl'
    | 'fairy'
    | 'elf'
    | 'stonegiant'
    | 'raven'
    | 'starunicorn';
  image?: string;
  accentColor: string;
}

export interface StoryScene {
  id: string;
  paragraphs: string[];
  illustration?: {
    src: string;
    caption: string;
    alt: string;
  };
  quote?: string;
}

export interface Chapter {
  id: number;
  partNumber: number;
  partRoman: string;
  partTitle: string;
  title: string;
  subtitle: string;
  readMinutes: number;
  location: string;
  epigraph: string;
  scenes: StoryScene[];
  unlocksDocumentId?: string;
}

export interface SecretDocument {
  id: string;
  category: string;
  title: string;
  author: string;
  era: string;
  sealColor: 'burgundy' | 'gold' | 'teal';
  sealInitial: string;
  unlockChapter: number;
  preamble: string;
  body: string[];
  signature: string;
  hiddenClueTitle: string;
  hiddenClueText: string;
}

export interface ProphecySection {
  id: string;
  roman: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  image?: string;
  imageCaption?: string;
}
