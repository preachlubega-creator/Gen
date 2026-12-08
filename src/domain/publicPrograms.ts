import type { SectorSlug } from './types.ts';

export const ACADEMY_PROGRAMS: Array<{
  slug: SectorSlug;
  sectorName: string;
  projectName: string;
  description: string;
  fee: number;
}> = [
  {
    slug: 'agriculture',
    sectorName: 'Agriculture',
    projectName: 'Solar Drip Horticulture Expansion',
    description:
      'Build practical skills in crop production, soil health, irrigation, and harvest planning.',
    fee: 50_000,
  },
  {
    slug: 'piggery',
    sectorName: 'Piggery',
    projectName: 'Farrowing Wing & Biogas Digester',
    description:
      'Learn responsible pig husbandry, breeding, animal health, and farm enterprise basics.',
    fee: 75_000,
  },
  {
    slug: 'poultry',
    sectorName: 'Poultry',
    projectName: 'Layer House B — 1,500 Birds',
    description:
      'Explore flock care, poultry health, feed planning, and egg production.',
    fee: 50_000,
  },
  {
    slug: 'vertical_farming',
    sectorName: 'Vertical Farming',
    projectName: 'NFT Leafy Greens Urban Pod',
    description:
      'Get introduced to hydroponic systems, nutrient management, and urban food growing.',
    fee: 60_000,
  },
];

export const MOBILE_MONEY_DETAILS = {
  recipientName: '',
  phoneNumber: '',
};
