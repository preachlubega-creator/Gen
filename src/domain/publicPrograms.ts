import type { SectorSlug } from './types.ts';

export interface SectorProject {
  slug: SectorSlug;
  sectorName: string;
  projectName: string;
  description: string;
  vision: string;
  videoUrl: string;
  videoPoster: string;
  fee: number;
  fundingTarget: number;
  currentFunding: number;
  impactMetrics: Array<{ label: string; value: string }>;
  supportTiers: number[];
}

export const ACADEMY_PROGRAMS: SectorProject[] = [
  {
    slug: 'poultry',
    sectorName: 'Poultry Sector',
    projectName: 'Layer House B — 1,500 Birds',
    description:
      'High-density, biosecure egg production with automated feeding systems and sustainable flock management.',
    vision:
      'Empower young farmers with modern poultry production techniques to ensure regional food security and create sustainable livelihoods.',
    videoUrl: 'https://cdn.pixabay.com/video/2021/04/12/70873-537440401_large.mp4', // Loop of hens feeding/drinking, nature/animals only
    videoPoster: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=1200',
    fee: 50_000,
    fundingTarget: 25_000_000,
    currentFunding: 14_250_000,
    impactMetrics: [
      { label: 'Egg Output/Day', value: '1,200+' },
      { label: 'Trainees Supported', value: '45 Youth' },
      { label: 'Biosecurity Grade', value: 'A+' },
    ],
    supportTiers: [10000, 25000, 50000, 100000, 250000],
  },
  {
    slug: 'agriculture',
    sectorName: 'Agriculture Sector',
    projectName: 'Solar Drip Horticulture Expansion',
    description:
      'Climate-smart horticulture using solar-powered drip irrigation for year-round high-value crop yields.',
    vision:
      'Transform traditional farming through technology-driven irrigation, enabling climate-resilient crop production.',
    videoUrl: 'https://cdn.pixabay.com/video/2020/05/25/40149-425164834_large.mp4', // Looping plants/crops growing, nature only
    videoPoster: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200',
    fee: 50_000,
    fundingTarget: 30_000_000,
    currentFunding: 18_900_000,
    impactMetrics: [
      { label: 'Hectares Irrigated', value: '12 Ha' },
      { label: 'Water Efficiency', value: '85%' },
      { label: 'Annual Harvests', value: '4 Cycles' },
    ],
    supportTiers: [10000, 25000, 50000, 100000, 250000],
  },
  {
    slug: 'piggery',
    sectorName: 'Piggery Sector',
    projectName: 'Farrowing Wing & Biogas Digester',
    description:
      'Modern swine husbandry with circular energy integration — converting animal waste into clean farm power.',
    vision:
      'Demonstrate closed-loop waste management in livestock systems, turning environmental challenges into clean energy.',
    videoUrl: 'https://cdn.pixabay.com/video/2019/04/23/23011-332490084_large.mp4', // Looping farm animals, nature only
    videoPoster: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=1200',
    fee: 75_000,
    fundingTarget: 40_000_000,
    currentFunding: 22_100_000,
    impactMetrics: [
      { label: 'Biogas Output', value: '45 m³/day' },
      { label: 'Farrowing Capacity', value: '120 Sows' },
      { label: 'Carbon Offset', value: '18 Tons/Yr' },
    ],
    supportTiers: [10000, 25000, 50000, 100000, 250000],
  },
  {
    slug: 'vertical_farming',
    sectorName: 'Vertical Farming',
    projectName: 'NFT Leafy Greens Urban Pod',
    description:
      'Precision hydroponic cultivation of high-value leafy greens in space-optimized vertical growing pods.',
    vision:
      'Pioneer urban agricultural technology that produces fresh, chemical-free food using 90% less land and water.',
    videoUrl: 'https://cdn.pixabay.com/video/2020/06/18/42470-433022511_large.mp4', // Looping hydroponic plants, nature only
    videoPoster: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&q=80&w=1200',
    fee: 60_000,
    fundingTarget: 20_000_000,
    currentFunding: 11_400_000,
    impactMetrics: [
      { label: 'Yield per m²', value: '10x Open Field' },
      { label: 'Water Saved', value: '92%' },
      { label: 'Zero Pesticides', value: '100% Pure' },
    ],
    supportTiers: [10000, 25000, 50000, 100000, 250000],
  },
];

export const MOBILE_MONEY_DETAILS = {
  recipientName: 'Gen Z AgriRise Enterprise Ltd',
  phoneNumber: '+256 770 000 000',
};

