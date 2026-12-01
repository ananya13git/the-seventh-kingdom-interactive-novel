import { Chapter } from '../../types/story';
import { PART_1_CHAPTERS } from './part1';
import { PART_2_CHAPTERS } from './part2';
import { PART_3_CHAPTERS } from './part3';
import { PART_4_CHAPTERS } from './part4';
import { PART_5_CHAPTERS } from './part5';

export const ALL_CHAPTERS: Chapter[] = [
  ...PART_1_CHAPTERS,
  ...PART_2_CHAPTERS,
  ...PART_3_CHAPTERS,
  ...PART_4_CHAPTERS,
  ...PART_5_CHAPTERS,
];

export const PARTS_META = [
  { partNumber: 1, partRoman: 'I', title: 'The Princess and the Forgotten Key', chapters: PART_1_CHAPTERS },
  { partNumber: 2, partRoman: 'II', title: 'The Forest That Whispers', chapters: PART_2_CHAPTERS },
  { partNumber: 3, partRoman: 'III', title: 'The Crown of Shadows', chapters: PART_3_CHAPTERS },
  { partNumber: 4, partRoman: 'IV', title: 'The Truth Beneath Seven Crowns', chapters: PART_4_CHAPTERS },
  { partNumber: 5, partRoman: 'V', title: 'The Seventh Awakening', chapters: PART_5_CHAPTERS },
];
