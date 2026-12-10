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

export interface ProjectAnalysis {
  tagline: string;
  overview: string;
  specs: Array<{ label: string; value: string }>;
  capabilities: string[];
  advantages: Array<{ title: string; detail: string }>;
}

export const PROJECT_ANALYSIS: Record<SectorSlug, ProjectAnalysis> = {
  poultry: {
    tagline: 'High-density climate-controlled layer infrastructure with integrated feed-cost buffering.',
    overview:
      'The Poultry Department operates modern tunnel-ventilated layer facilities designed to break the cycles of erratic egg pricing and unstable feed costs that push young commercial producers out of business. Every flock is supported by strict zone biosecurity, automated feeding and watering, and direct offtake routes into regional institutions and supermarkets.',
    specs: [
      { label: 'Flock Specification', value: '1,500 ISA / Bovans Brown commercial layers' },
      { label: 'Housing Standard', value: 'Tunnel-ventilated, climate-monitored housing' },
      { label: 'Feed & Water Line', value: 'Automated chain feeders & nipple drinkers' },
      { label: 'Lay Rate Range', value: '85% – 90% peak (1,200 – 1,350 eggs / day)' },
      { label: 'Cold Storage Buffer', value: 'On-site 4°C room, 3-day buffer capacity' },
      { label: 'Flock Health Baseline', value: '<3% mortality target, full vet vaccination cycle' },
      { label: 'Biosecurity Protocol', value: 'Strict 2-tier footbath, visitor sign-in, PPE zones' },
    ],
    capabilities: [
      'Automated daily egg collection, grading, and weight-based tray packaging',
      'Continuous humidity, temperature, and ammonia monitoring to protect laying persistence',
      'On-site feed-mixing ration protocol yielding an estimated 15% feed-cost buffer',
      'Rigorous daily health scoring with standardized vaccination & deworming calendars',
      'End-to-end batch traceability from day-old chick arrival to supermarket drop-off',
    ],
    advantages: [
      {
        title: 'Guaranteed Institutional Offtake',
        detail:
          'Long-term supply agreements with regional schools, hotels, and retail groceries stabilize wholesale unit economics.',
      },
      {
        title: 'Shielded Feed Margin',
        detail:
          'In-house ration formulation buffers against volatile raw-grain market swings that undermine conventional smallholders.',
      },
      {
        title: 'Youth Enterprise Incubator',
        detail:
          '45 youth apprentices per cycle gain hands-on operational leadership across flock health, inventory, and accounting.',
      },
      {
        title: 'Daily Cash Generation',
        detail:
          'Reliable day-by-day cash flow provides non-dilutive working capital across all other cooperative production blocks.',
      },
    ],
  },
  agriculture: {
    tagline: 'Precision solar-powered drip horticulture enabling year-round high-value off-season harvests.',
    overview:
      'By replacing rain-dependent cultivation with precision solar drip irrigation, the Horticulture Department secures continuous crop production regardless of dry seasons. Water and water-soluble nutrients are delivered directly to plant root zones, multiplying yield densities while conserving regional water tables.',
    specs: [
      { label: 'Acreage Under Drip', value: '12 hectares divided across 6 managed block fields' },
      { label: 'Pumping Infrastructure', value: '5.5 kW solar DC submersible pump array w/ hybrid backup' },
      { label: 'Distribution Technology', value: 'Pressure-compensating emitter driplines (90-95% uniformity)' },
      { label: 'Water Conservation', value: '~60% water reduction relative to furrow irrigation' },
      { label: 'Target Crops', value: 'Determinate tomatoes, sweet peppers, red bulb onions, kale' },
      { label: 'Rotation Cycle', value: '4 staggered 90-day cultivation cycles annually' },
      { label: 'Fertigation System', value: 'Dual Venturi injectors for targeted liquid feed delivery' },
    ],
    capabilities: [
      'Zoned solenoid scheduling matching soil moisture sensors across topographies',
      'Rapid maintenance workflows for sand-media filtration and dripline acid flushing',
      'Integrated Pest Management (IPM) deploying scouting grids and bio-pesticides',
      'Greenhouse seedling nursery producing hardened, disease-free field transplants',
      'Post-harvest cold handling preserving field freshness and extending shelf life',
    ],
    advantages: [
      {
        title: 'Off-Season Premium Pricing',
        detail:
          'Solar pumping sustains peak vegetable supply during drought periods when market prices routinely spike 2x to 3x.',
      },
      {
        title: 'Climate-Shock Resilience',
        detail:
          'Eliminates vulnerability to unpredictable rains, ensuring reliable delivery commitments to urban wholesale buyers.',
      },
      {
        title: 'Applied Agronomic Learning',
        detail:
          'Trainees master soil chemistry, drip hydraulic design, fertigation calculation, and disease diagnostics in active field blocks.',
      },
      {
        title: 'High Land Efficiency',
        detail:
          'Intensive multi-cropping delivers triple the annual output of conventional rain-fed acreages on identical land area.',
      },
    ],
  },
  piggery: {
    tagline: 'Circular-economy swine husbandry coupling high-growth genetics with on-farm biogas energy.',
    overview:
      'The Piggery Division integrates modern swine breeding and fattening with an anaerobic biodigester system. Waste is automatically flushed from slatted pens into digestion chambers, generating clean methane gas for farm electricity and nutrient-dense organic fertilizer for field crops.',
    specs: [
      { label: 'Breeding Herd Baseline', value: '120 active sows (Camborough / Large White crosses)' },
      { label: 'Housing Engineering', value: 'Slatted concrete pens with separate creep heating zones' },
      { label: 'Waste Channel', value: 'Gravity-fed sub-floor slurry channels into digester sump' },
      { label: 'Biodigester Volume', value: '100 m³ continuous-flow fixed-dome digestion unit' },
      { label: 'Daily Biogas Yield', value: '~45 m³ clean methane gas output per 24-hour cycle' },
      { label: 'Electricity Generation', value: 'Dedicated 10 kVA biogas-fueled generator for pumps & lights' },
      { label: 'Bio-Fertilizer Production', value: 'Digested bio-slurry bagged for horticulture soil enrichment' },
    ],
    capabilities: [
      'Artificial insemination protocol maintaining genetic vigor and lean meat ratios',
      'Controlled creep feeding, iron supplementation, and warmth regulation for piglets',
      'Sub-floor hydraulic flushing eliminating manual manure handling and odor drift',
      'Continuous digester pressure monitoring with biological scrubber for H2S removal',
      'Precise sow-card indexing tracking litter sizes, weaning weights, and parity cycles',
    ],
    advantages: [
      {
        title: 'Energy Self-Sufficiency',
        detail:
          'Captured methane powers poultry brooder heat and farm irrigation pumping, displacing grid bills and diesel purchases.',
      },
      {
        title: 'Closed Organic Loop',
        detail:
          'Mineralized bio-slurry directly fertilizes the 12-hectare horticulture plots, avoiding expensive synthetic chemical inputs.',
      },
      {
        title: 'High-Margin Weaner Sales',
        detail:
          'Quality breeding lines command premium prices from emerging smallholders seeking high-performance piglets.',
      },
      {
        title: 'Carbon-Offset Potential',
        detail:
          'Diverting manure into closed methane digestion offsets roughly 18 tons of carbon dioxide equivalents per operational year.',
      },
    ],
  },
  vertical_farming: {
    tagline: 'Controlled-environment NFT hydroponics maximizing nutrient efficiency in ultra-dense urban pods.',
    overview:
      'The Vertical Farming Pod represents the apex of modern space and resource efficiency. Operating closed-loop Nutrient Film Technique (NFT) gullies arranged in vertical tiers, the system produces crisp, zero-pesticide gourmet greens and culinary herbs at ten times the yield density of open fields.',
    specs: [
      { label: 'Footprint & Tiering', value: '320 m² enclosed pod with 6 vertical production tiers' },
      { label: 'Hydroponic System', value: 'Food-grade closed-recirculation NFT gullies' },
      { label: 'Water Conservation', value: '~92% water recovery compared to traditional open plots' },
      { label: 'Nutrient Management', value: 'Automated digital EC and pH dosing controllers' },
      { label: 'Seed-to-Harvest Cycle', value: '21 to 28 days for butterhead lettuce, mint, and basil' },
      { label: 'Pesticide Application', value: '100% zero chemical pesticides or soil-borne fungicides' },
      { label: 'Supplemental Spectrum', value: 'High-efficiency horticulture LED strips for cloudy cycles' },
    ],
    capabilities: [
      'Continuous recirculation monitoring with automatic electrical conductivity correction',
      'Rapid seedling germinating chamber with high-humidity microclimate regulation',
      'Staggered gully seeding schedule delivering predictable weekly harvests without gaps',
      'Zero-soil sanitation allowing direct food-grade packaging within minutes of cutting',
      'Urban distribution model tailored for direct supply to restaurants and salad bars',
    ],
    advantages: [
      {
        title: '10x Spatial Efficiency',
        detail:
          'Vertical stacking allows maximum commercial food production on small peri-urban footprints near consumption centers.',
      },
      {
        title: 'Pesticide-Free Premium',
        detail:
          'Clean, soil-less harvest attracts health-conscious urban consumers and high-end restaurant culinary partnerships.',
      },
      {
        title: 'Weather-Proof Harvests',
        detail:
          'Protected microclimates shield leafy greens from scorching heat waves, torrential rains, and soil pathogens.',
      },
      {
        title: 'Accelerated Youth Learning',
        detail:
          'A rapid 28-day crop cycle gives youth trainees four times as many complete crop seasons per year to build expertise.',
      },
    ],
  },
};


