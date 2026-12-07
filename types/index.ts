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
  diameterOptions: string[];
  heightOptions: string[];
  lidCompatibility: string[];
  foodGrade: boolean;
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
  plainMoq: string;
  printedPrice: number;
  printedMoq: string;
}

export interface SizeWisePrice {
  size: string;
  price: number;
  coreThickness: string;
  diameter: string;
  height: string;
}

export interface AluminumSeries {
  seriesId: string;
  innerDiameter: string;
  items: {
    size: string;
    suitableFor: string;
    moq: string;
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
  moq: string;
  diameter: string;
  height: string;
  lid: string;
  wallThickness: string;
  image: string;
  packingImages?: string[];
  suitableFor: string;
}

export interface StoreProduct {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  unitPrice: number;
  moq: number;
  size: string;
  lidType: string;
  wallThickness: string;
  image: string;
  gallery?: string[];
  features: string[];
  popularUses?: string[];
  diameterOptions?: string[];
  lidCompatibility?: string[];
  foodGrade: boolean;
  inStock: boolean;
  featured: boolean;
}


