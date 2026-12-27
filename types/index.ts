export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  popularUses: string[];
  features: string[];
  moq: string;
  priceRange: string;
  exportPriceRange?: string;
  diameterOptions: string[];
  heightOptions: string[];
  lidCompatibility: string[];
  foodGrade: boolean;
}

export interface ShopProduct {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  shareThumb?: string;
  gallery: string[];
  domesticPrice: number; // +91 India price per piece (INR) - Non-Print / Base
  withBrandingDomesticPrice?: number; // +91 India price per piece with custom branding
  exportPrice: number; // International outside-India price per piece (INR)
  withBrandingExportPrice?: number; // Export price per piece with custom branding
  comparePrice?: number; // Strike-through / higher tier reference price
  moq: number; // Minimum pieces per batch (at least 500)
  diameter: string;
  height: string;
  wallThickness: string;
  lid: string;
  foodGrade: boolean;
  inStock: boolean;
  stockCount?: number;
  badge?: string;
  exportBreakdown?: {
    plain: number;
    printed: number;
    matt: number;
    gloss: number;
    spotUv: number;
    goldFoilMatt: number;
    goldFoilUv: number;
    embossFoil: number;
    premiumFull: number;
  };
}

export interface SpecColorTube {
  id: string;
  name: string;
  colorCode: string;
  bgHex: string;
  textColor: string;
  image: string;
  finish: string;
  capacity: string;
  netWeight: string;
  height: string;
  innerDiameter: string;
  outerDiameter: string;
  wallThickness: string;
  bestFor: string[];
}

export interface PricingTier {
  capacity: string;
  plainPrice: number;
  exportPlainPrice: number;
  plainMoq: string;
  printedPrice: number;
  exportPrintedPrice: number;
  printedMoq: string;
  sizeNote?: string;
}

export interface SizeWisePrice {
  size: string;
  price: number;
  exportPlainPrice: number;
  exportPrintedPrice: number;
  exportPremiumPrice: number;
  coreThickness: string;
  diameter: string;
  height: string;
}

export interface ExportRateRow {
  diameterGroup: '65 MM' | '83 MM' | '100 MM';
  innerDiameterLabel: string;
  outerDiameterLabel: string;
  heightOption: string;
  plain: number;
  printed: number;
  mattLam: number;
  glossLam: number;
  spotUv: number;
  goldFoilMatt: number;
  goldFoilSpotUv: number;
  embossDebossFoil: number;
  premiumFullFinish: number;
}

export interface AluminumSeries {
  seriesId: string;
  innerDiameter: string;
  items: {
    size: string;
    suitableFor: string;
    moq: string;
    domesticPrice: number;
    exportPrice: number;
  }[];
}

export interface LidOption {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  features: string[];
  recommendedFor: string[];
  icon: string;
  badge?: string;
}

export interface TeamContact {
  name: string;
  role: string;
  phone: string;
  whatsapp: string;
  email?: string;
  avatar?: string;
}

export interface BlueprintSpec {
  id: string;
  name: string;
  capacity: string;
  rate: number;
  exportRate: number;
  exportPrintedRate: number;
  moq: string;
  diameter: string;
  height: string;
  lid: string;
  wallThickness: string;
  image: string;
  packingImages?: string[];
  suitableFor: string;
}
