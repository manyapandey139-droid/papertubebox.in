export interface SampleKitOption {
  id: string;
  slug: string;
  title: string;
  badge: string;
  highlightBadge?: string;
  subtitle: string;
  domesticPrice: number;
  exportPrice: number;
  comparePrice: number;
  image: string;
  boxCountLabel: string;
  size: string;
  lid: string;
  finish: string;
  points: string[];
}

export const SAMPLE_KITS: SampleKitOption[] = [
  {
    id: 'prod-sample-kit-combo',
    slug: 'complete-sample-kit-combo-8-boxes',
    title: 'Complete Combo Sample Kit (Standard + Airtight)',
    badge: 'BEST VALUE • 8 BOXES',
    highlightBadge: 'Most Popular Trial Pack',
    subtitle: 'Includes BOTH 4 Standard Gold-Lid Boxes + 4 Airtight Foil-Lined Boxes (100g to 1kg)',
    domesticPrice: 1999,
    exportPrice: 2499,
    comparePrice: 2499,
    image: '/images/sample-kit-combo-1999.jpg',
    boxCountLabel: '8 Physical Boxes (100g, 200g, 500g, 1kg × 2)',
    size: '100gm, 200gm, 500gm & 1kg (Both Variants)',
    lid: 'Standard Gold Lid + EoE Foil + Black PP Cap',
    finish: 'Combo Sample Kit (8 Boxes)',
    points: [
      '4 Standard Gold-Lid Boxes (Push-Fit + Metal Base)',
      '4 Airtight Foil-Lined Boxes (EoE Seal + Black PP Cap)',
      'Compare sizing, strength & lid fitting side-by-side',
    ],
  },
  {
    id: 'prod-sample-kit-airtight',
    slug: 'airtight-foil-sample-kit-4-boxes',
    title: 'Airtight Foil-Lined Box Sample Kit',
    badge: 'AIRTIGHT + FOIL • 4 BOXES',
    subtitle: '100gm, 200gm, 500gm & 1kg • Food-Grade Aluminium Foil + EoE Seal + Black PP Lid',
    domesticPrice: 999,
    exportPrice: 1499,
    comparePrice: 1299,
    image: '/images/sample-kit-airtight-999.jpg',
    boxCountLabel: '4 Physical Boxes (100g, 200g, 500g, 1kg)',
    size: '100gm, 200gm, 500gm & 1kg (Airtight)',
    lid: 'EoE Opener Lid + Black PP Cap + Metal Base',
    finish: 'Airtight Aluminium Foil Sample Kit',
    points: [
      'Tamper-Evident EoE Pull-Tab Opener Lid',
      'Food-Grade Internal Aluminium Foil Lining',
      'Reusable Black Airtight PP Cap + Metal Bottom',
    ],
  },
  {
    id: 'prod-sample-kit-standard',
    slug: 'standard-non-foil-sample-kit-4-boxes',
    title: 'Standard Box Sample Kit (Non-Airtight / Non-Foil)',
    badge: 'NON-AIR / NON-FOIL • 4 BOXES',
    subtitle: '100gm, 200gm, 500gm & 1kg • Classic Kraft Body with Gold Metal Push-Fit Lids',
    domesticPrice: 999,
    exportPrice: 1499,
    comparePrice: 1299,
    image: '/images/sample-kit-standard-999.jpg',
    boxCountLabel: '4 Physical Boxes (100g, 200g, 500g, 1kg)',
    size: '100gm, 200gm, 500gm & 1kg (Standard Non-Foil)',
    lid: 'Gold Metal Push-Fit Lid & Base',
    finish: 'Non-Airtight / Non-Foil Sample Kit',
    points: [
      'Classic Rigid Kraft Tubes (Non-Airtight & Non-Foil)',
      'Gold Metallic Push-Fit Top & Durable Metal Base',
      'Great for Dhoopbatti, Whole Spices & Dry Goods',
    ],
  },
];
