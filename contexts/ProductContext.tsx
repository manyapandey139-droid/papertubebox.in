'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { StoreProduct } from '@/types';

export const DEFAULT_STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'eoe-canisters',
    slug: 'eoe-canisters',
    name: 'Easy-Open (EoE) Canister with PP Cap',
    category: 'Easy-Open (EoE)',
    tagline: 'Dual Closure: Hermetic Aluminium Pull Ring + Reusable PP Over-Cap',
    description:
      'Flagship food and fragrance composite paper canister combining an airtight aluminium tear-off seal with a clear reusable PP plastic cap for everyday freshness.',
    unitPrice: 15,
    moq: 500,
    size: 'Ø 76 mm × 150 mm (Standard)',
    lidType: 'Easy Open (EoE) + PP Lid',
    wallThickness: '2.0 mm Multi-Ply Kraft Board',
    image: '/images/product-dual-canisters.jpg',
    gallery: [
      '/images/product-dual-canisters.jpg',
      '/images/product-eoe-pp-cap.jpg',
      '/images/product-eoe-pull-tab.jpg',
      '/images/spec-tube-silver-lid-details.jpg',
      '/images/product-gold-metal-lid.jpg',
    ],
    features: [
      'Tamper-proof aluminium pull-tab ring',
      'Reusable food-grade transparent PP over-cap',
      'Internal food-grade aluminium barrier foil',
      'High crush resistance for Pan-India shipping',
    ],
    popularUses: ['Dry Fruits & Nuts', 'Roasted Makhana', 'Cookies', 'Loose Tea', 'Scented Dhoop'],
    diameterOptions: ['65 mm', '76 mm', '83 mm', '100 mm'],
    lidCompatibility: ['Easy Open (EoE) + PP Lid', 'Gold Metal Lid'],
    foodGrade: true,
    inStock: true,
    featured: true,
  },
  {
    id: 'spec-100g-powder',
    slug: '100gm-powder-box',
    name: '100gm Powder Paper Tube Box',
    category: 'Powder & Dry Fruit',
    tagline: 'Compact 65mm × 120mm Cylindrical Box with Metal Tin Lid',
    description:
      'Ideal 100g packaging cylinder made with 1.5–2.0mm rigid kraft paperboard and fitted with top and bottom metal tin closures.',
    unitPrice: 10,
    moq: 1000,
    size: 'Ø 65 mm × 120 mm (100g)',
    lidType: 'Metal (Tin) Top & Bottom',
    wallThickness: '1.5 – 2.0 mm Kraft Board',
    image: '/images/spec-100g-powder-box.jpg',
    gallery: ['/images/spec-100g-powder-box.jpg', '/images/tube-kraft-clean.jpg'],
    features: [
      'Factory direct rate: ₹10 / piece',
      'Moisture-resistant kraft core construction',
      'Smooth top & bottom metal tinplate closure',
      'Ready for custom brand label printing',
    ],
    popularUses: ['Herbal Powder', 'Multani Mitti', 'Fine Spices', 'Ayurvedic Churna'],
    diameterOptions: ['65 mm'],
    lidCompatibility: ['Metal (Tin) Top & Bottom'],
    foodGrade: true,
    inStock: true,
    featured: true,
  },
  {
    id: 'spec-250g-powder',
    slug: '250gm-powder-box',
    name: '250gm Powder & Spice Paper Tube Box',
    category: 'Powder & Dry Fruit',
    tagline: 'Versatile 65mm × 150mm Canister for Spices, Tea & Powders',
    description:
      '250g capacity rigid paper tube box with sturdy spiral-wound wall and precision-curled gold tinplate closures.',
    unitPrice: 15,
    moq: 1000,
    size: 'Ø 65 mm × 150 mm (250g)',
    lidType: 'Metal (Tin) Top & Bottom',
    wallThickness: '1.5 – 2.0 mm Kraft Board',
    image: '/images/spec-250g-powder-box.jpg',
    gallery: ['/images/spec-250g-powder-box.jpg', '/images/spec-100g-powder-box.jpg'],
    features: [
      'Factory direct rate: ₹15 / piece',
      '250g capacity for spices, teas & powders',
      'Leak-proof precision metal seam',
      'Supports full CMYK label wrapping',
    ],
    popularUses: ['Spices & Masalas', 'Protein Powders', 'Loose Tea', 'Ayurvedic Formulations'],
    diameterOptions: ['65 mm'],
    lidCompatibility: ['Metal (Tin) Top & Bottom'],
    foodGrade: true,
    inStock: true,
    featured: true,
  },
  {
    id: 'dry-fruit-boxes',
    slug: 'dry-fruit-boxes',
    name: '500gm Dry Fruit & Powder Tube Box',
    category: 'Powder & Dry Fruit',
    tagline: 'Wide 87mm × 160mm Food-Grade Canister for Nuts & Powders',
    description:
      'Heavy-duty 500g capacity container crafted for California almonds, cashews, walnuts, roasted makhana, and gourmet dry fruits.',
    unitPrice: 20,
    moq: 2000,
    size: 'Ø 87 mm × 160 mm (500g)',
    lidType: 'Metal (Tin) Top & Bottom',
    wallThickness: '1.5 – 2.0 mm Kraft Board',
    image: '/images/spec-500g-dryfruit-box.jpg',
    gallery: [
      '/images/spec-500g-dryfruit-box.jpg',
      '/images/spec-1kg-dryfruit-box.jpg',
      '/images/product-dual-canisters.jpg',
    ],
    features: [
      'Food-safe internal aluminium foil barrier option',
      'Wide 87mm mouth for easy dry fruit filling',
      'Protects natural crunch and prevents oxidation',
      'Festive and retail shelf-ready finish',
    ],
    popularUses: ['Almonds', 'Cashews', 'Pistachios', 'Roasted Makhana', 'Dates'],
    diameterOptions: ['83 mm', '87 mm'],
    lidCompatibility: ['Metal (Tin) Top & Bottom', 'Easy Open (EoE) + PP Lid'],
    foodGrade: true,
    inStock: true,
    featured: true,
  },
  {
    id: 'spec-1kg-dryfruit',
    slug: '1kg-dry-fruit-powder-box',
    name: '1 Kg Jumbo Dry Fruit & Powder Box',
    category: 'Powder & Dry Fruit',
    tagline: 'Tall 87mm × 230mm Family-Pack Rigid Cylinder',
    description:
      'Full 1 Kg family-pack cylindrical container built with reinforced spiral-wound walls and airtight metal closures for bulk nuts and powders.',
    unitPrice: 25,
    moq: 2500,
    size: 'Ø 87 mm × 230 mm (1 Kg)',
    lidType: 'Metal (Tin) Top & Bottom',
    wallThickness: '1.5 – 2.0 mm Kraft Board',
    image: '/images/spec-1kg-dryfruit-box.jpg',
    gallery: ['/images/spec-1kg-dryfruit-box.jpg', '/images/spec-500g-dryfruit-box.jpg'],
    features: [
      'Full 1 Kg bulk capacity',
      'High-strength crush-proof kraft cylinder',
      'Tight-fitting gold metal lid & base',
      'Ideal for supermarket retail & festive packs',
    ],
    popularUses: ['1 Kg Dry Fruits', 'Walnuts & Dates', 'Bulk Protein Powder', 'Cookies'],
    diameterOptions: ['87 mm'],
    lidCompatibility: ['Metal (Tin) Top & Bottom'],
    foodGrade: true,
    inStock: true,
    featured: true,
  },
  {
    id: 'dhoopbatti-boxes',
    slug: 'dhoopbatti-boxes',
    name: 'Dhoopbatti Sticks Box (100g / 65mm)',
    category: 'Dhoopbatti Boxes',
    tagline: 'Standard 65mm × 5.5" Incense Cylinder with Aroma Lock',
    description:
      'India’s trusted cylindrical box for wet dhoop and dry fragrant dhoop sticks. Locks essential oil fragrance and comes in carton or shrink-wrap lots.',
    unitPrice: 15,
    moq: 1000,
    size: 'Ø 65 mm × 5.5 Inch (139.7 mm)',
    lidType: 'Gold Metal (Tin) Top & Bottom',
    wallThickness: '1.5 – 2.0 mm Kraft Board',
    image: '/images/spec-dhoopbatti-65mm-box.jpg',
    gallery: [
      '/images/spec-dhoopbatti-65mm-box.jpg',
      '/images/spec-dhoopbatti-carton-packing-1.jpg',
      '/images/spec-dhoopbatti-carton-packing-2.jpg',
      '/images/spec-dhoopbatti-bunch-packing.jpg',
    ],
    features: [
      'Holds 40–60 dhoopbatti sticks comfortably',
      'Aroma-preserving barrier lining',
      '5 Master Cartons = 1,000 Pcs packing option',
      'Multiple matte color options available',
    ],
    popularUses: ['Cow Dung Dhoop', 'Bambooless Dhoop Sticks', 'Wet Dhoop', 'Hawan Samagri'],
    diameterOptions: ['65 mm'],
    lidCompatibility: ['Gold Metal Lid', 'Tin Lids'],
    foodGrade: false,
    inStock: true,
    featured: true,
  },
  {
    id: 'spec-dhoop-87mm',
    slug: 'dhoopbatti-87mm-jumbo-box',
    name: 'Dhoopbatti Sticks Box (87mm Jumbo)',
    category: 'Dhoopbatti Boxes',
    tagline: 'Wide 87mm × 5.5" Premium Bulk Dhoop Cylinder',
    description:
      'Oversized 87mm diameter paper tube box for family-pack fragrant dhoop sticks, temple cones, and luxury spiritual gift assortments.',
    unitPrice: 20,
    moq: 3000,
    size: 'Ø 87 mm × 5.5 Inch (139.7 mm)',
    lidType: 'Gold Metal (Tin) Top & Bottom',
    wallThickness: '1.5 – 2.0 mm Kraft Board',
    image: '/images/spec-dhoopbatti-87mm-box.jpg',
    gallery: ['/images/spec-dhoopbatti-87mm-box.jpg', '/images/spec-dhoopbatti-65mm-box.jpg'],
    features: [
      'Wide 87mm jumbo capacity cylinder',
      'Moisture & fragrance lock interior',
      'Heavy-duty carton packing for dispatch',
      'Custom spiritual artwork compatible',
    ],
    popularUses: ['Jumbo Dhoop Packs', 'Temple Cones', 'Spiritual Gift Sets'],
    diameterOptions: ['87 mm'],
    lidCompatibility: ['Gold Metal Lid'],
    foodGrade: false,
    inStock: true,
    featured: true,
  },
  {
    id: 'spec-silver-lid-tube',
    slug: 'silver-metal-lid-paper-tube',
    name: 'Silver Metal Lid Paper Tube Box',
    category: 'Custom Tubes',
    tagline: '83.8mm × 101.6mm Multi-Utility Kraft Cylinder with Silver Lid',
    description:
      'Clean matte kraft exterior paired with brushed silver metal top and bottom lids and optional white food-grade inner lining.',
    unitPrice: 18,
    moq: 1000,
    size: '3.3 Inch (83.8 mm) × 4 Inch (101.6 mm)',
    lidType: 'Silver Metal Top & Bottom Lid',
    wallThickness: '2.0 mm Kraft Board (Optional White Inner)',
    image: '/images/spec-tube-silver-lid-details.jpg',
    gallery: [
      '/images/spec-tube-silver-lid-details.jpg',
      '/images/spec-tube-silver-lid-overview.jpg',
      '/images/spec-tube-silver-lid-angle.jpg',
      '/images/spec-tube-silver-lid-exploded.jpg',
    ],
    features: [
      'Sleek brushed silver tinplate lid & base',
      'Optional food-grade white interior liner',
      'Compact squat cylinder ideal for retail display',
      'Durable spiral-wound body',
    ],
    popularUses: ['Gourmet Tea', 'Chocolates & Cookies', 'Skincare Jars', 'Dry Fruits'],
    diameterOptions: ['83.8 mm'],
    lidCompatibility: ['Silver Metal Lid'],
    foodGrade: true,
    inStock: true,
    featured: true,
  },
  {
    id: 'tea-packaging',
    slug: 'tea-packaging',
    name: 'Gourmet Tea Caddy Paper Tubes',
    category: 'Tea & Spices',
    tagline: 'Aroma-Retaining Caddies for CTC, Darjeeling & Herbal Teas',
    description:
      'Luxury tea cylinders crafted with food-grade barrier foils and airtight metal lids to lock in delicate volatile tea aromas.',
    unitPrice: 15,
    moq: 500,
    size: 'Ø 76 mm × 150 mm',
    lidType: 'Airtight Metal Lid / EoE',
    wallThickness: '2.0 mm Rigid Kraft',
    image: '/images/tube-spec-green.jpg',
    gallery: ['/images/tube-spec-green.jpg', '/images/product-gold-metal-lid.jpg', '/images/tube-spec-black.jpg'],
    features: [
      '100% light-blocking and airtight barrier',
      'Gold and silver metallic tinplate lids',
      'Reusable luxury canister finish',
      'Custom embossed brand artwork support',
    ],
    popularUses: ['Assam CTC Tea', 'Darjeeling Loose Tea', 'Matcha Powder', 'Herbal Tisanes'],
    diameterOptions: ['65 mm', '76 mm', '83 mm'],
    lidCompatibility: ['Airtight Metal Lid', 'Easy Open (EoE)'],
    foodGrade: true,
    inStock: true,
    featured: false,
  },
  {
    id: 'makhana-boxes',
    slug: 'makhana-boxes',
    name: 'Roasted Makhana Canister Boxes',
    category: 'Powder & Dry Fruit',
    tagline: 'Crunch-Preserving Cylinders for Flavored Foxnuts',
    description:
      'Moisture-lock composite canisters engineered to keep roasted and flavored makhana crispy and unbroken on retail shelves.',
    unitPrice: 15,
    moq: 500,
    size: 'Ø 83 mm × 160 mm',
    lidType: 'Easy Open (EoE) + PP Cap',
    wallThickness: '2.0 mm Rigid Kraft',
    image: '/images/product-eoe-pp-cap.jpg',
    gallery: ['/images/product-eoe-pp-cap.jpg', '/images/product-eoe-pull-tab.jpg', '/images/tube-kraft-clean.jpg'],
    features: [
      'Ultra-crisp moisture lock barrier',
      'Lightweight yet shock-resistant body',
      'Full 360-degree retail graphic wrap',
      'Fits 70g, 100g, and 150g snack portions',
    ],
    popularUses: ['Peri Peri Makhana', 'Cheese Makhana', 'Salted Foxnuts'],
    diameterOptions: ['76 mm', '83 mm', '100 mm'],
    lidCompatibility: ['Easy Open (EoE) + PP Cap', 'Metal Lid'],
    foodGrade: true,
    inStock: true,
    featured: false,
  },
  {
    id: 'agarbatti-boxes',
    slug: 'agarbatti-boxes',
    name: 'Luxury Agarbatti Paper Tubes',
    category: 'Dhoopbatti Boxes',
    tagline: 'Tall Rigid Tubes for 8-Inch & 9-Inch Incense Sticks',
    description:
      'Elongated rigid cylinders providing 360-degree crush protection for delicate flora and masala agarbatti sticks.',
    unitPrice: 14,
    moq: 500,
    size: 'Ø 50 mm × 250 mm (10")',
    lidType: 'Airtight Metal / Rolled Paper Cap',
    wallThickness: '2.0 mm Rigid Kraft Core',
    image: '/images/tube-spec-black.jpg',
    gallery: ['/images/tube-spec-black.jpg', '/images/tube-spec-maroon.jpg', '/images/tube-kraft-clean.jpg'],
    features: [
      'Full-length rigid protection against breakage',
      'Airtight seal preserves scent longevity',
      'Supports gold foil stamping & matte lamination',
      'Available in Maroon, Black, Green & Kraft',
    ],
    popularUses: ['8" & 9" Agarbatti', 'Flora Incense Sticks', 'Temple Gift Packs'],
    diameterOptions: ['45 mm', '50 mm', '60 mm'],
    lidCompatibility: ['Airtight Metal Lid', 'Matching Paper Cap'],
    foodGrade: false,
    inStock: true,
    featured: false,
  },
  {
    id: 'masala-packaging',
    slug: 'masala-packaging',
    name: 'Masala & Whole Spice Canisters',
    category: 'Tea & Spices',
    tagline: 'Oil-Resistant Spice Shield Containers for Retail Shelves',
    description:
      'Rigid composite spice canisters built to resist spice oil migration and keep ground masalas and whole spices aromatic.',
    unitPrice: 12,
    moq: 500,
    size: 'Ø 65 mm × 130 mm',
    lidType: 'Airtight Metal / Shaker Lid',
    wallThickness: '2.0 mm Kraft Board',
    image: '/images/tube-spec-yellow.jpg',
    gallery: ['/images/tube-spec-yellow.jpg', '/images/spec-100g-powder-box.jpg', '/images/spec-250g-powder-box.jpg'],
    features: [
      'Oil-resistant inner foil lamination',
      'Shaker or airtight tin lid options',
      'Zero aroma cross-contamination',
      'High-impact supermarket shelf presence',
    ],
    popularUses: ['Garam Masala', 'Turmeric & Chilli', 'Cardamom Pods', 'Saffron'],
    diameterOptions: ['60 mm', '65 mm', '76 mm'],
    lidCompatibility: ['Metal Airtight Lid', 'Shaker Lid', 'Easy Open (EoE)'],
    foodGrade: true,
    inStock: true,
    featured: false,
  },
  {
    id: 'food-packaging',
    slug: 'food-packaging',
    name: 'Cookies & Healthy Snack Cylinders',
    category: 'Easy-Open (EoE)',
    tagline: 'Certified Food-Safe Packaging for Cookies & Protein Snacks',
    description:
      'Custom round packaging for dry confectionery, cookies, granola, and protein snacks preventing transit breakage.',
    unitPrice: 14,
    moq: 500,
    size: 'Ø 76 mm × 160 mm',
    lidType: 'Easy Open (EoE) + PP Cap',
    wallThickness: '2.0 mm Food-Safe Kraft',
    image: '/images/product-eoe-pull-tab.jpg',
    gallery: ['/images/product-eoe-pull-tab.jpg', '/images/product-eoe-pp-cap.jpg', '/images/tube-spec-brown.jpg'],
    features: [
      'Food-grade certified inner lining & inks',
      'Grease-proof and moisture-proof interior',
      'Tamper-evident pull-ring seal compatibility',
      'Crush-proof walls protect fragile biscuits',
    ],
    popularUses: ['Artisan Cookies', 'Protein Bars', 'Wafers & Pretzels', 'Chocolates'],
    diameterOptions: ['65 mm', '76 mm', '83 mm', '100 mm'],
    lidCompatibility: ['Easy Open (EoE) + PP Overcap', 'Metal Snap Lid'],
    foodGrade: true,
    inStock: true,
    featured: false,
  },
  {
    id: 'cosmetic-packaging',
    slug: 'cosmetic-packaging',
    name: 'Eco Cosmetic & Skincare Paper Tubes',
    category: 'Cosmetics & Gifts',
    tagline: 'Plastic-Free Luxury Tubes for Serums, Balms & Bath Salts',
    description:
      'Minimalist pastel and matte laminated cosmetic cylinders designed for sustainable beauty and personal care brands.',
    unitPrice: 12,
    moq: 500,
    size: 'Ø 50 mm × 120 mm',
    lidType: 'Rolled Paper Flush Lid',
    wallThickness: '2.0 mm Rigid Kraft',
    image: '/images/tube-spec-pink.jpg',
    gallery: ['/images/tube-spec-pink.jpg', '/images/tube-spec-lavender.jpg', '/images/tube-spec-white.jpg'],
    features: [
      '100% plastic-free biodegradable tube body',
      'Soft-touch matte lamination finishes',
      'Telescoping flush paper caps',
      'Custom Pantone brand color matching',
    ],
    popularUses: ['Skincare Bottles', 'Bath Salts', 'Lip Balms', 'Perfume Atomizers'],
    diameterOptions: ['25 mm', '35 mm', '50 mm', '60 mm', '76 mm'],
    lidCompatibility: ['Rolled Paper Flush Lid', 'Metal Accent Lid'],
    foodGrade: false,
    inStock: true,
    featured: false,
  },
  {
    id: 'gift-packaging',
    slug: 'gift-packaging',
    name: 'Luxury Gift Hamper Round Boxes',
    category: 'Cosmetics & Gifts',
    tagline: 'Handcrafted Round Gift Cylinders with Metallic Foil Accents',
    description:
      'Opulent heavy-duty round gift boxes for Diwali hampers, corporate merchandise, and luxury boutique gifting.',
    unitPrice: 20,
    moq: 500,
    size: 'Ø 100 mm × 200 mm',
    lidType: 'Deep Slip Paper / Gold Metal Lid',
    wallThickness: '3.0 mm Heavy-Duty Rigid Wall',
    image: '/images/tube-spec-maroon.jpg',
    gallery: ['/images/tube-spec-maroon.jpg', '/images/product-gold-metal-lid.jpg', '/images/tube-spec-black.jpg'],
    features: [
      'Sturdy 3mm rigid spiral-wound walls',
      'Gold foil, rose gold foil & spot UV ready',
      'Custom velvet or paper inserts available',
      'Memorable premium unboxing experience',
    ],
    popularUses: ['Diwali Gift Hampers', 'Corporate Kits', 'Wedding Favors', 'Luxury Bottles'],
    diameterOptions: ['76 mm', '83 mm', '100 mm', '120 mm'],
    lidCompatibility: ['Deep Slip Paper Lid', 'Gold Metal Lid'],
    foodGrade: false,
    inStock: true,
    featured: false,
  },
  {
    id: 'multani-mitti-boxes',
    slug: 'multani-mitti-boxes',
    name: 'Multani Mitti & Herbal Clay Boxes',
    category: 'Cosmetics & Gifts',
    tagline: 'Leak-Proof Canisters for Herbal Face Packs & Clays',
    description:
      'Seamless leak-proof paperboard canisters tailored for Fuller’s Earth (Multani Mitti), Ubtan, and botanical bath powders.',
    unitPrice: 12,
    moq: 500,
    size: 'Ø 65 mm × 140 mm',
    lidType: 'Airtight Metal / Eco Paper Lid',
    wallThickness: '2.0 mm Rigid Kraft',
    image: '/images/tube-spec-white.jpg',
    gallery: ['/images/tube-spec-white.jpg', '/images/tube-spec-light-green.jpg', '/images/spec-250g-powder-box.jpg'],
    features: [
      'Zero-leakage precision rolled seam',
      'Internal moisture seal keeps clay dry',
      'Clean botanical label printing options',
      'Available in 100g to 500g capacities',
    ],
    popularUses: ['Multani Mitti', 'Herbal Ubtan', 'Charcoal Face Powder', 'Bath Clay'],
    diameterOptions: ['60 mm', '65 mm', '76 mm'],
    lidCompatibility: ['Airtight Metal Lid', 'Eco Paper Lid', 'PP Cap'],
    foodGrade: false,
    inStock: true,
    featured: false,
  },
  {
    id: 'custom-paper-tubes',
    slug: 'custom-paper-tubes',
    name: 'Custom Industrial & Mailing Paper Tubes',
    category: 'Custom Tubes',
    tagline: 'Bespoke Industrial Cores, Postal Tubes & Custom Toolings',
    description:
      'Heavy-duty spiral paper cores and postal mailing tubes with plastic end plugs, manufactured directly at our Kanpur plant.',
    unitPrice: 10,
    moq: 500,
    size: 'Ø 50 mm – 150 mm × Custom Length',
    lidType: 'Plastic End Plugs / Metal Ends',
    wallThickness: '2.0 – 5.0 mm Heavy Kraft Core',
    image: '/images/tube-kraft-clean.jpg',
    gallery: ['/images/tube-kraft-clean.jpg', '/images/tube-spec-black.jpg', '/images/product-dual-canisters.jpg'],
    features: [
      'Core wall thickness customizable up to 5mm',
      'High crush strength tested for 150+ kg load',
      'Tight-fit white or black plastic end caps',
      'Lengths cut to order up to 1,500 mm',
    ],
    popularUses: ['Document Mailing', 'Textile Paper Cores', 'Film Winding Cores', 'Posters'],
    diameterOptions: ['38 mm', '50 mm', '76 mm', '100 mm', '150 mm'],
    lidCompatibility: ['Plastic End Caps', 'Metal Ends'],
    foodGrade: false,
    inStock: true,
    featured: false,
  },
];

interface ProductContextType {
  products: StoreProduct[];
  addProduct: (product: Omit<StoreProduct, 'id' | 'slug'>) => StoreProduct;
  updateProduct: (id: string, updates: Partial<StoreProduct>) => void;
  deleteProduct: (id: string) => void;
  resetDefaultProducts: () => void;
  getProductBySlug: (slug: string) => StoreProduct | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const STORAGE_KEY = 'ptb_products_catalog_v1';

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<StoreProduct[]>(DEFAULT_STORE_PRODUCTS);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed);
        }
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STORE_PRODUCTS));
      }
    } catch {
      setProducts(DEFAULT_STORE_PRODUCTS);
    }
  }, []);

  const persistProducts = (updated: StoreProduct[]) => {
    setProducts(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage quota errors cleanly
    }
  };

  const addProduct = (productData: Omit<StoreProduct, 'id' | 'slug'>): StoreProduct => {
    const baseSlug = productData.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const id = `prod-${Date.now()}`;
    const slug = `${baseSlug || 'product'}-${Date.now().toString().slice(-4)}`;

    const newProduct: StoreProduct = {
      ...productData,
      id,
      slug,
      gallery: productData.gallery && productData.gallery.length > 0 ? productData.gallery : [productData.image],
    };

    const updated = [newProduct, ...products];
    persistProducts(updated);
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<StoreProduct>) => {
    const updated = products.map((p) => {
      if (p.id !== id) return p;
      const merged = { ...p, ...updates };
      if (updates.image && (!merged.gallery || merged.gallery.length === 0)) {
        merged.gallery = [updates.image];
      }
      return merged;
    });
    persistProducts(updated);
  };

  const deleteProduct = (id: string) => {
    const updated = products.filter((p) => p.id !== id);
    persistProducts(updated);
  };

  const resetDefaultProducts = () => {
    persistProducts(DEFAULT_STORE_PRODUCTS);
  };

  const getProductBySlug = (slug: string) => {
    return products.find((p) => p.slug === slug || p.id === slug);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        resetDefaultProducts,
        getProductBySlug,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) throw new Error('useProducts must be used within a ProductProvider');
  return context;
}
