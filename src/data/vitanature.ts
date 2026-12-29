import {
  VitaNatureBusinessStatus,
  VitaNatureCategory,
  VitaNatureProduct,
} from '@/types';

export const MCS_VITANATURE_PROFILE = {
  brandName: 'MCS VitaNature',
  parentLabel: 'A Member of MCS Group',
  brandDescription: 'Natural Food Products, Nutrition & Wellness.',
  proposedSlogan: "Nature's Goodness. Better Living.",
  /**
   * Configurable business status: 'proposed' | 'under_development' | 'active'.
   * Kept as 'under_development' / 'proposed' until confirmed by MCS Group management.
   */
  businessStatus: 'under_development' as VitaNatureBusinessStatus,
  statusBadgeText: 'Proposed Division · Under Development',
  statusNotice:
    'MCS VitaNature is a proposed natural food and wellness division under MCS Group. Products, manufacturing workflows, and export partnerships shown here represent planned development concepts and are subject to company confirmation and applicable regulatory approvals before commercial release.',
  introduction:
    'MCS VitaNature is a proposed natural food manufacturing and wellness products business under MCS Group, established with the vision of developing high-quality natural food products for the Sri Lankan domestic market and international export markets.',
  secondaryDescription:
    "The business focuses on fruit-based products, dried fruits, fruit powders, natural juices, organic beverages, dried leafy vegetable powders, green nutrition products, and herbal wellness products—adding value to Sri Lanka's agricultural resources by transforming locally sourced fruits, vegetables, and natural ingredients into convenient, quality-controlled, and market-ready products.",
  hero: {
    headline: 'FROM NATURE TO BETTER LIVING.',
    description:
      'Discover the natural goodness of Sri Lanka through fruit-based products, dried tropical fruits, nutritious powders and natural wellness products.',
    image: '/images/vitanature/hero.jpg',
    imageAlt: 'Fresh Sri Lankan tropical fruits and natural green botanicals',
  },
  markets: {
    domestic: {
      title: 'Sri Lankan Domestic Market',
      description:
        'Proposed domestic distribution channels connecting Sri Lankan households, hospitality venues, and specialty retailers with locally value-added natural foods.',
      channels: [
        'Supermarkets & retail outlets',
        'Grocery shops & food distributors',
        'Health food & specialty retailers',
        'Hotels, restaurants & hospitality businesses',
        'Online sales & direct customers',
        'Wholesale & institutional customers',
      ],
    },
    export: {
      title: 'International Export Market',
      description:
        'Proposed export development pathways positioned to supply overseas importers, distributors, and private-label partners once production & regulatory approvals are active.',
      headline: 'Connecting Sri Lankan Natural Products with Global Markets.',
      channels: [
        'International food importers & overseas distributors',
        'Wholesalers & international supermarket chains',
        'Health food & natural product retailers',
        'Private-label food product businesses',
        'Food ingredient suppliers & food manufacturers',
      ],
    },
  },
  manufacturingWorkflow: [
    {
      stage: 'Stage 1',
      title: 'Raw Material Sourcing',
      subtitle: 'Sri Lankan farmers & agricultural suppliers',
      items: ['Tropical fruits', 'Vegetables & leafy greens', 'Herbs & natural ingredients'],
    },
    {
      stage: 'Stage 2',
      title: 'Processing & Manufacturing',
      subtitle: 'Proposed value-addition operations',
      items: [
        'Raw material inspection, cleaning & preparation',
        'Dehydration & powder production',
        'Fruit-based confectionery & beverage processing',
        'Protective packaging',
      ],
    },
    {
      stage: 'Stage 3',
      title: 'Quality Control',
      subtitle: 'Proposed food safety & traceability checks',
      items: [
        'Ingredient & hygiene checks',
        'Product testing & batch identification',
        'Packaging inspections & traceability',
      ],
    },
    {
      stage: 'Stage 4',
      title: 'Distribution',
      subtitle: 'Local & international markets',
      items: [
        'Sri Lankan retail, supermarkets, hotels & online channels',
        'International importers, wholesalers & private-label partners',
      ],
    },
  ],
  qualityCommitments: [
    'Careful selection of raw materials',
    'Responsible sourcing of fruits and vegetables',
    'Food safety and hygiene management',
    'Proper processing and dehydration methods',
    'Quality inspection & product testing',
    'Appropriate packaging and storage',
    'Product traceability & batch identification',
    'Compliance with applicable local and international regulations',
  ],
  futureQualityTargets: [
    {
      name: 'GMP',
      description: 'Good Manufacturing Practice framework targeted for future operational readiness.',
    },
    {
      name: 'HACCP',
      description: 'Hazard Analysis and Critical Control Points food safety system target.',
    },
    {
      name: 'ISO Food Safety',
      description: 'Alignment with international ISO food safety management standards as a future development goal.',
    },
  ],
  regulatoryCategories: [
    {
      category: 'Ordinary Food Products',
      note: 'Standard food labelling, ingredient accuracy, and hygiene compliance.',
    },
    {
      category: 'Food Ingredients',
      note: 'Fruit and vegetable powders supplied for beverage, bakery, and food preparation uses.',
    },
    {
      category: 'Food Supplements',
      note: 'Subject to verified nutritional testing and applicable food authority rules.',
    },
    {
      category: 'Herbal Wellness Products',
      note: 'Traditional plant-based ingredients without unverified disease-treatment claims.',
    },
    {
      category: 'Medicinal Products (Regulated)',
      note: 'Separate regulated category requiring formal authority approval; unapproved herbal items are never presented as authorised medicines.',
    },
  ],
  sustainabilityObjectives: [
    'Promote locally grown Sri Lankan fruits and vegetables',
    'Support Sri Lankan farmers through reliable sourcing pathways',
    'Add value to domestic agricultural resources',
    'Reduce avoidable post-harvest food waste via dehydration and powder processing',
    'Encourage responsible ingredient sourcing',
    'Develop environmentally responsible packaging options',
    'Support local employment opportunities',
    'Promote sustainable food processing practices',
  ],
  coreValues: [
    'Quality & Food Safety',
    'Customer Satisfaction',
    'Integrity & Transparency',
    'Innovation',
    'Sustainability',
    'Responsible Manufacturing',
    'Sri Lankan Agricultural Development',
  ],
} as const;

export const VITANATURE_CATEGORIES: VitaNatureCategory[] = [
  {
    id: 'cat-fruit-products',
    name: 'Fruit-Based Products',
    shortTitle: 'Fruit Products',
    slug: 'fruit-products',
    description:
      'Value-added Sri Lankan tropical fruit confectionery and snacks crafted from locally sourced mango, pineapple, banana, and papaya.',
    image: '/images/vitanature/categories/fruit-products.webp',
    imageAlt: 'Fresh Sri Lankan tropical mango, pineapple, banana, and papaya pieces',
    sampleItems: [
      'Natural fruit toffees',
      'Fruit sweets & confectionery',
      'Mango-based products',
      'Pineapple-based products',
      'Banana-based products',
      'Papaya-based products',
      'Tropical fruit snacks',
      'Value-added fruit confectionery',
    ],
    regulatoryNote:
      'Product formulations, ingredients, and commercial availability are pending administrator approval prior to retail release.',
  },
  {
    id: 'cat-dried-fruits',
    name: 'Dehydrated & Dried Fruits',
    shortTitle: 'Dried Fruits',
    slug: 'dried-fruits',
    description:
      'Convenient, shelf-stable dehydrated Sri Lankan tropical fruits preserving natural taste and vibrant colour.',
    image: '/images/vitanature/categories/dried-fruits.webp',
    imageAlt: 'Gourmet dehydrated Sri Lankan mango, pineapple, banana, and papaya slices',
    sampleItems: [
      'Dried mango',
      'Dried pineapple',
      'Dried banana',
      'Dried papaya',
      'Mixed tropical dried fruits',
      'Seasonal dehydrated fruit products',
    ],
    regulatoryNote:
      'Net weights, ingredient declarations, and shelf-life details are added only after verified laboratory testing and packaging confirmation.',
  },
  {
    id: 'cat-fruit-powders',
    name: 'Fruit Powders',
    shortTitle: 'Fruit Powders',
    slug: 'fruit-powders',
    description:
      'Fine tropical fruit powders designed for beverages, smoothies, bakery creations, culinary recipes, and food ingredient manufacturing.',
    potentialUses: [
      'Natural beverages & smoothies',
      'Bakery & confectionery products',
      'Home & commercial food preparation',
      'Industrial food ingredient manufacturing',
    ],
    image: '/images/vitanature/categories/fruit-powders.webp',
    imageAlt: 'Vibrant natural mango, pineapple, papaya, and banana fruit powders in ceramic bowls',
    sampleItems: [
      'Mango powder',
      'Pineapple powder',
      'Banana powder',
      'Papaya powder',
      'Other tropical fruit-based powders',
      'Food & beverage ingredient blends',
    ],
    regulatoryNote:
      'Only verified usage applications are listed; technical specification sheets are provided once production batches are confirmed.',
  },
  {
    id: 'cat-beverages',
    name: 'Natural & Organic Beverages',
    shortTitle: 'Natural Beverages',
    slug: 'beverages',
    description:
      'Refreshing Sri Lankan tropical fruit juices, natural beverages, and fruit-based drink concentrates.',
    image: '/images/vitanature/categories/beverages.webp',
    imageAlt: 'Chilled natural Sri Lankan mango, pineapple, papaya, and banana beverages',
    sampleItems: [
      'Natural fruit juices',
      'Tropical fruit beverages',
      'Fruit-based drink concentrates',
      'Other natural beverage formulations',
    ],
    regulatoryNote:
      'Important: The term "organic" is used strictly where valid certification and documented evidence exist. Nutritional values and shelf life are published only after verified product testing.',
  },
  {
    id: 'cat-green-nutrition',
    name: 'Dried Leafy Vegetables & Green Nutrition',
    shortTitle: 'Green Nutrition',
    slug: 'green-nutrition',
    description:
      'Nutrient-rich dried Sri Lankan leafy vegetable powders including moringa, gotukola, and curry leaf ingredients.',
    image: '/images/vitanature/categories/green-nutrition.webp',
    imageAlt: 'Moringa, gotukola, and curry leaf powders with fresh Sri Lankan green leaves',
    sampleItems: [
      'Moringa leaf powder',
      'Gotukola powder',
      'Curry leaf powder',
      'Dried leafy vegetable powders',
      'Vegetable-based nutritional ingredients',
    ],
    regulatoryNote:
      'Nutritional profiles are published solely from verified laboratory testing. These natural food ingredients do not claim to cure, prevent, or treat diseases.',
  },
  {
    id: 'cat-herbal-wellness',
    name: 'Herbal & Natural Wellness',
    shortTitle: 'Herbal Wellness',
    slug: 'herbal-wellness',
    description:
      'Traditional Sri Lankan herbal powders and plant-based wellness ingredients prepared under strict regulatory review.',
    image: '/images/vitanature/categories/herbal-wellness.webp',
    imageAlt: 'Traditional Sri Lankan cinnamon, turmeric, cardamom, and herbal wellness botanicals',
    sampleItems: [
      'Selected traditional herbal powders',
      'Sri Lankan herbal culinary & wellness ingredients',
      'Plant-based wellness blends',
      'Regulated herbal items (subject to formal approval)',
    ],
    regulatoryNote:
      'Medicinal products are managed as a separate regulated category. No unapproved herbal item is presented as an authorised medicine or paired with unverified therapeutic claims.',
  },
];

/**
 * Complete MCS VitaNature catalog (24 products across 6 categories) mapped to
 * all 85 packaging & product photography assets from FINAL PACAGING.
 * Every product uses its packaging photo as the primary cover image (`image`).
 * All fields (title, price, description, cover image, gallery) are editable
 * from the Admin Panel.
 */
export const INITIAL_VITANATURE_PRODUCTS: VitaNatureProduct[] = [
  // ── 1. Fruit-Based Products (4 products, 16 images) ────────────────────────
  {
    id: 'vn-fresh-banana-pieces',
    name: 'Fresh Banana Pieces',
    slug: 'fresh-banana-pieces',
    categorySlug: 'fruit-products',
    categoryName: 'Fruit-Based Products',
    shortDescription:
      'Naturally sweet Sri Lankan banana pieces packed for convenient snacking, culinary use, and fresh fruit servings.',
    description:
      'Selected ripe Sri Lankan bananas carefully prepared and hygienically packed to retain natural sweetness, creamy texture, and tropical aroma. Ideal for direct snacking, desserts, breakfast bowls, and hospitality supply.',
    ingredients: '100% Selected Sri Lankan Banana.',
    productForm: 'Fresh Cut Fruit Pack',
    netWeight: '250g',
    packagingDetails: 'Sealed food-grade protective pouch / retail pack',
    variants: ['150g Pack', '250g Pack', '500g Family Pack', 'Bulk Foodservice'],
    storageInformation: 'Store chilled or in a cool, dry place away from direct sunlight.',
    nutritionalInformation:
      'Naturally contains dietary fibre, potassium, and natural fruit energy. Verified lab panel published on commercial release.',
    batchTraceability: 'Batch coded with packing date & source region.',
    image: '/images/vitanature/products/fruit-products/banana-pcs-pack.webp',
    imageAlt: 'Fresh Banana Pieces final packaging',
    gallery: [
      '/images/vitanature/products/fruit-products/banana-pcs-pack.webp',
      '/images/vitanature/products/fruit-products/banana-pcs-1.webp',
      '/images/vitanature/products/fruit-products/banana-pcs-2.webp',
      '/images/vitanature/products/fruit-products/banana-pcs-3.webp',
    ],
    priceLkr: 850,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'ordinary_food',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-fresh-mango-pieces',
    name: 'Fresh Mango Pieces',
    slug: 'fresh-mango-pieces',
    categorySlug: 'fruit-products',
    categoryName: 'Fruit-Based Products',
    shortDescription:
      'Juicy golden Sri Lankan mango pieces hygienically packed with rich natural tropical flavour.',
    description:
      'Hand-selected Sri Lankan mangoes cut into convenient bite-sized pieces and sealed in protective packaging. Great for healthy snacks, smoothies, desserts, hotel buffets, and value-added retail shelves.',
    ingredients: '100% Selected Sri Lankan Mango.',
    productForm: 'Fresh Cut Fruit Pack',
    netWeight: '250g',
    packagingDetails: 'Sealed food-grade protective pouch / retail pack',
    variants: ['150g Pack', '250g Pack', '500g Family Pack', 'Bulk Foodservice'],
    storageInformation: 'Store chilled or in a cool, dry place away from direct sunlight.',
    nutritionalInformation:
      'Naturally rich in vitamin C, beta-carotene, and tropical fruit fibre. Verified lab panel published on commercial release.',
    batchTraceability: 'Batch coded with packing date & source region.',
    image: '/images/vitanature/products/fruit-products/mango-pcs-pack.webp',
    imageAlt: 'Fresh Mango Pieces final packaging',
    gallery: [
      '/images/vitanature/products/fruit-products/mango-pcs-pack.webp',
      '/images/vitanature/products/fruit-products/mango-pcs-1.webp',
      '/images/vitanature/products/fruit-products/mango-pcs-2.webp',
      '/images/vitanature/products/fruit-products/mango-pcs-3.webp',
    ],
    priceLkr: 1150,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'ordinary_food',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-fresh-papaya-pieces',
    name: 'Fresh Papaya Pieces',
    slug: 'fresh-papaya-pieces',
    categorySlug: 'fruit-products',
    categoryName: 'Fruit-Based Products',
    shortDescription:
      'Vibrant ripe Sri Lankan papaya pieces packed fresh for wholesome everyday enjoyment.',
    description:
      'Farm-sourced Sri Lankan papaya cleanly prepared into ready-to-enjoy cubes. Naturally refreshing and ideal for breakfast platters, fruit salads, smoothies, and retail foodservice distribution.',
    ingredients: '100% Selected Sri Lankan Papaya.',
    productForm: 'Fresh Cut Fruit Pack',
    netWeight: '250g',
    packagingDetails: 'Sealed food-grade protective pouch / retail pack',
    variants: ['150g Pack', '250g Pack', '500g Family Pack', 'Bulk Foodservice'],
    storageInformation: 'Store chilled or in a cool, dry place away from direct sunlight.',
    nutritionalInformation:
      'Naturally contains vitamin A, vitamin C, and digestive fruit enzymes. Verified lab panel published on commercial release.',
    batchTraceability: 'Batch coded with packing date & source region.',
    image: '/images/vitanature/products/fruit-products/papaya-pcs-pack.webp',
    imageAlt: 'Fresh Papaya Pieces final packaging',
    gallery: [
      '/images/vitanature/products/fruit-products/papaya-pcs-pack.webp',
      '/images/vitanature/products/fruit-products/papaya-pcs-1.webp',
      '/images/vitanature/products/fruit-products/papaya-pcs-2.webp',
      '/images/vitanature/products/fruit-products/papaya-pcs-3.webp',
    ],
    priceLkr: 950,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'ordinary_food',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-fresh-pineapple-pieces',
    name: 'Fresh Pineapple Pieces',
    slug: 'fresh-pineapple-pieces',
    categorySlug: 'fruit-products',
    categoryName: 'Fruit-Based Products',
    shortDescription:
      'Tangy-sweet Sri Lankan pineapple pieces cleanly cut and sealed for peak freshness.',
    description:
      'Sun-ripened Sri Lankan pineapples peeled, trimmed, and cut into golden chunks. Designed for immediate enjoyment, culinary garnishes, juices, desserts, and hospitality supply.',
    ingredients: '100% Selected Sri Lankan Pineapple.',
    productForm: 'Fresh Cut Fruit Pack',
    netWeight: '250g',
    packagingDetails: 'Sealed food-grade protective pouch / retail pack',
    variants: ['150g Pack', '250g Pack', '500g Family Pack', 'Bulk Foodservice'],
    storageInformation: 'Store chilled or in a cool, dry place away from direct sunlight.',
    nutritionalInformation:
      'Naturally rich in vitamin C, manganese, and bromelain. Verified lab panel published on commercial release.',
    batchTraceability: 'Batch coded with packing date & source region.',
    image: '/images/vitanature/products/fruit-products/pine-pcs-pack.webp',
    imageAlt: 'Fresh Pineapple Pieces final packaging',
    gallery: [
      '/images/vitanature/products/fruit-products/pine-pcs-pack.webp',
      '/images/vitanature/products/fruit-products/pine-pcs-1.webp',
      '/images/vitanature/products/fruit-products/pine-pcs-2.webp',
      '/images/vitanature/products/fruit-products/pine-pcs-3.webp',
    ],
    priceLkr: 1050,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'ordinary_food',
    approvalStatus: 'approved',
  },

  // ── 2. Dehydrated & Dried Fruits (4 products, 16 images) ───────────────────
  {
    id: 'vn-dried-banana',
    name: 'Dehydrated Banana Slices',
    slug: 'dried-banana',
    categorySlug: 'dried-fruits',
    categoryName: 'Dehydrated & Dried Fruits',
    shortDescription:
      'Shelf-stable, naturally sweet dehydrated Sri Lankan banana slices with no artificial colours.',
    description:
      'Carefully dehydrated ripe Sri Lankan bananas delivering a chewy, flavour-packed natural snack with extended shelf life. Ideal for retail shelves, trail mixes, bakery toppings, and export gifting.',
    ingredients: '100% Dehydrated Sri Lankan Banana.',
    productForm: 'Dehydrated Slices',
    netWeight: '200g',
    packagingDetails: 'Resealable barrier-protected stand-up retail pouch',
    variants: ['100g Pouch', '200g Pouch', '500g Bulk', '1kg Export Pack'],
    storageInformation: 'Store in a cool, dry place. Reseal tightly after opening.',
    nutritionalInformation:
      'Naturally provides energy, potassium, and dietary fibre. Full lab nutritional table pending final confirmation.',
    batchTraceability: 'Batch coded with dehydration lot & expiry date.',
    image: '/images/vitanature/products/dried-fruits/dried-banana-pack.webp',
    imageAlt: 'Dehydrated Banana final packaging',
    gallery: [
      '/images/vitanature/products/dried-fruits/dried-banana-pack.webp',
      '/images/vitanature/products/dried-fruits/dried-banana-1.webp',
      '/images/vitanature/products/dried-fruits/dried-banana-2.webp',
      '/images/vitanature/products/dried-fruits/dried-banana-3.webp',
    ],
    priceLkr: 1150,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'ordinary_food',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-dried-mango',
    name: 'Dehydrated Tropical Mango',
    slug: 'dried-mango',
    categorySlug: 'dried-fruits',
    categoryName: 'Dehydrated & Dried Fruits',
    shortDescription:
      'Vibrant, gently dehydrated Sri Lankan mango slices bursting with natural tropical sweetness.',
    description:
      'Premium Sri Lankan mangoes gently dehydrated to preserve their rich golden colour, tangy-sweet taste, and aroma. A favourite healthy snack for domestic retail, hospitality, and international export.',
    ingredients: '100% Dehydrated Sri Lankan Mango.',
    productForm: 'Dehydrated Slices',
    netWeight: '250g',
    packagingDetails: 'Resealable barrier-protected stand-up retail pouch',
    variants: ['100g Pouch', '250g Pouch', '500g Bulk', '1kg Export Pack'],
    storageInformation: 'Store in a cool, dry place. Reseal tightly after opening.',
    nutritionalInformation:
      'Naturally contains vitamin A, vitamin C, and fruit fibre. Full lab nutritional table pending final confirmation.',
    batchTraceability: 'Batch coded with dehydration lot & expiry date.',
    image: '/images/vitanature/products/dried-fruits/dried-mango-pack.webp',
    imageAlt: 'Dehydrated Mango final packaging',
    gallery: [
      '/images/vitanature/products/dried-fruits/dried-mango-pack.webp',
      '/images/vitanature/products/dried-fruits/dried-mango-1.webp',
      '/images/vitanature/products/dried-fruits/dried-mango-2.webp',
      '/images/vitanature/products/dried-fruits/dried-mango-3.webp',
    ],
    priceLkr: 1450,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'ordinary_food',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-dried-papaya',
    name: 'Dehydrated Papaya Slices',
    slug: 'dried-papaya',
    categorySlug: 'dried-fruits',
    categoryName: 'Dehydrated & Dried Fruits',
    shortDescription:
      'Sweet, tender dehydrated Sri Lankan papaya slices perfect for snacking and baking.',
    description:
      'Ripe Sri Lankan papaya carefully sliced and gently dried to concentrate its warm tropical flavour. Great for lunchboxes, cereals, granola mixes, and international specialty stores.',
    ingredients: '100% Dehydrated Sri Lankan Papaya.',
    productForm: 'Dehydrated Slices',
    netWeight: '200g',
    packagingDetails: 'Resealable barrier-protected stand-up retail pouch',
    variants: ['100g Pouch', '200g Pouch', '500g Bulk', '1kg Export Pack'],
    storageInformation: 'Store in a cool, dry place. Reseal tightly after opening.',
    nutritionalInformation:
      'Naturally rich in antioxidants and dietary fibre. Full lab nutritional table pending final confirmation.',
    batchTraceability: 'Batch coded with dehydration lot & expiry date.',
    image: '/images/vitanature/products/dried-fruits/dried-papaya-pack.webp',
    imageAlt: 'Dehydrated Papaya final packaging',
    gallery: [
      '/images/vitanature/products/dried-fruits/dried-papaya-pack.webp',
      '/images/vitanature/products/dried-fruits/dried-papaya-1.webp',
      '/images/vitanature/products/dried-fruits/dried-papaya-2.webp',
      '/images/vitanature/products/dried-fruits/dried-papaya-3.webp',
    ],
    priceLkr: 1250,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'ordinary_food',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-dried-pineapple',
    name: 'Dehydrated Pineapple Rings',
    slug: 'dried-pineapple',
    categorySlug: 'dried-fruits',
    categoryName: 'Dehydrated & Dried Fruits',
    shortDescription:
      'Golden, aromatic dehydrated Sri Lankan pineapple rings with vibrant sweet-tangy flavour.',
    description:
      'Carefully selected Sri Lankan pineapples dehydrated into crisp-chewy golden rings without unnecessary additives. Ready for retail distribution, snack assortments, cocktail garnishes, and export.',
    ingredients: '100% Dehydrated Sri Lankan Pineapple.',
    productForm: 'Dehydrated Rings',
    netWeight: '200g',
    packagingDetails: 'Resealable barrier-protected stand-up retail pouch',
    variants: ['100g Pouch', '200g Pouch', '500g Bulk', '1kg Export Pack'],
    storageInformation: 'Store in a cool, dry place. Reseal tightly after opening.',
    nutritionalInformation:
      'Naturally contains vitamin C and manganese. Full lab nutritional table pending final confirmation.',
    batchTraceability: 'Batch coded with dehydration lot & expiry date.',
    image: '/images/vitanature/products/dried-fruits/dried-pineapple-pack.webp',
    imageAlt: 'Dehydrated Pineapple final packaging',
    gallery: [
      '/images/vitanature/products/dried-fruits/dried-pineapple-pack.webp',
      '/images/vitanature/products/dried-fruits/dried-pineapple-1.webp',
      '/images/vitanature/products/dried-fruits/dried-pineapple-2.webp',
      '/images/vitanature/products/dried-fruits/dried-pineapple-3.webp',
    ],
    priceLkr: 1350,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'ordinary_food',
    approvalStatus: 'approved',
  },

  // ── 3. Fruit Powders (4 products, 16 images) ───────────────────────────────
  {
    id: 'vn-banana-powder',
    name: 'Natural Banana Powder',
    slug: 'banana-powder',
    categorySlug: 'fruit-powders',
    categoryName: 'Fruit Powders',
    shortDescription:
      'Finely milled natural Sri Lankan banana powder for smoothies, baking, and food ingredients.',
    description:
      'Produced from dehydrated Sri Lankan bananas milled into a smooth, soluble powder. Excellent for protein shakes, bakery fillings, desserts, baby food formulations, and industrial beverage blends.',
    ingredients: '100% Dehydrated Sri Lankan Banana.',
    productForm: 'Fine Fruit Powder',
    netWeight: '250g',
    packagingDetails: 'Moisture-barrier foil pouch / food-grade retail jar',
    variants: ['150g Pouch', '250g Pouch', '500g Chef Pack', 'Bulk 5kg / 10kg'],
    storageInformation: 'Store tightly sealed in a cool, dry place.',
    nutritionalInformation:
      'Naturally contains potassium and fruit carbohydrates. Specification sheet available on request.',
    batchTraceability: 'Batch coded with milling lot & best-before date.',
    image: '/images/vitanature/products/fruit-powders/banana-pwd-pack.webp',
    imageAlt: 'Banana Powder final packaging',
    gallery: [
      '/images/vitanature/products/fruit-powders/banana-pwd-pack.webp',
      '/images/vitanature/products/fruit-powders/banana-pwd-1.webp',
      '/images/vitanature/products/fruit-powders/banana-pwd-2.webp',
      '/images/vitanature/products/fruit-powders/banana-pwd-3.webp',
    ],
    priceLkr: 1450,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'food_ingredient',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-mango-powder',
    name: 'Tropical Mango Powder',
    slug: 'mango-powder',
    categorySlug: 'fruit-powders',
    categoryName: 'Fruit Powders',
    shortDescription:
      'Rich golden Sri Lankan mango powder crafted for beverages, desserts, and culinary creations.',
    description:
      'Finely milled tropical mango powder capturing the bright sweetness and vibrant colour of ripe Sri Lankan mangoes. Ideal for smoothies, yoghurts, ice cream, confectionery, and export food manufacturing.',
    ingredients: '100% Dehydrated Sri Lankan Mango.',
    productForm: 'Fine Fruit Powder',
    netWeight: '250g',
    packagingDetails: 'Moisture-barrier foil pouch / food-grade retail jar',
    variants: ['150g Pouch', '250g Pouch', '500g Chef Pack', 'Bulk 5kg / 10kg'],
    storageInformation: 'Store tightly sealed in a cool, dry place.',
    nutritionalInformation:
      'Naturally retains mango flavour, aroma, and vitamin C. Specification sheet available on request.',
    batchTraceability: 'Batch coded with milling lot & best-before date.',
    image: '/images/vitanature/products/fruit-powders/mango-pwd-pack.webp',
    imageAlt: 'Mango Powder final packaging',
    gallery: [
      '/images/vitanature/products/fruit-powders/mango-pwd-pack.webp',
      '/images/vitanature/products/fruit-powders/mango-pwd-1.webp',
      '/images/vitanature/products/fruit-powders/mango-pwd-2.webp',
      '/images/vitanature/products/fruit-powders/mango-pwd-3.webp',
    ],
    priceLkr: 1850,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'food_ingredient',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-papaya-powder',
    name: 'Natural Papaya Powder',
    slug: 'papaya-powder',
    categorySlug: 'fruit-powders',
    categoryName: 'Fruit Powders',
    shortDescription:
      'Smooth, naturally sweet Sri Lankan papaya powder ideal for drinks, baking, and blends.',
    description:
      'Dehydrated ripe Sri Lankan papaya finely ground for effortless blending into smoothies, functional food mixes, desserts, marinades, and commercial beverage formulations.',
    ingredients: '100% Dehydrated Sri Lankan Papaya.',
    productForm: 'Fine Fruit Powder',
    netWeight: '250g',
    packagingDetails: 'Moisture-barrier foil pouch / food-grade retail jar',
    variants: ['150g Pouch', '250g Pouch', '500g Chef Pack', 'Bulk 5kg / 10kg'],
    storageInformation: 'Store tightly sealed in a cool, dry place.',
    nutritionalInformation:
      'Naturally contains fruit fibre and antioxidants. Specification sheet available on request.',
    batchTraceability: 'Batch coded with milling lot & best-before date.',
    image: '/images/vitanature/products/fruit-powders/papaya-pwd-pack.webp',
    imageAlt: 'Papaya Powder final packaging',
    gallery: [
      '/images/vitanature/products/fruit-powders/papaya-pwd-pack.webp',
      '/images/vitanature/products/fruit-powders/papaya-pwd-1.webp',
      '/images/vitanature/products/fruit-powders/papaya-pwd-2.webp',
      '/images/vitanature/products/fruit-powders/papaya-pwd-3.webp',
    ],
    priceLkr: 1650,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'food_ingredient',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-pineapple-powder',
    name: 'Tropical Pineapple Powder',
    slug: 'pineapple-powder',
    categorySlug: 'fruit-powders',
    categoryName: 'Fruit Powders',
    shortDescription:
      'Zesty golden Sri Lankan pineapple powder for beverages, bakery glazes, and food manufacturing.',
    description:
      'Concentrated tropical pineapple flavour in a convenient, shelf-stable fine powder. Ideal for instant drinks, mocktails, pastries, sauces, and natural food seasoning applications.',
    ingredients: '100% Dehydrated Sri Lankan Pineapple.',
    productForm: 'Fine Fruit Powder',
    netWeight: '250g',
    packagingDetails: 'Moisture-barrier foil pouch / food-grade retail jar',
    variants: ['150g Pouch', '250g Pouch', '500g Chef Pack', 'Bulk 5kg / 10kg'],
    storageInformation: 'Store tightly sealed in a cool, dry place.',
    nutritionalInformation:
      'Naturally contains vitamin C and natural fruit acids. Specification sheet available on request.',
    batchTraceability: 'Batch coded with milling lot & best-before date.',
    image: '/images/vitanature/products/fruit-powders/pine-pwd-pack.webp',
    imageAlt: 'Pineapple Powder final packaging',
    gallery: [
      '/images/vitanature/products/fruit-powders/pine-pwd-pack.webp',
      '/images/vitanature/products/fruit-powders/pine-pwd-1.webp',
      '/images/vitanature/products/fruit-powders/pine-pwd-2.webp',
      '/images/vitanature/products/fruit-powders/pine-pwd-3.webp',
    ],
    priceLkr: 1750,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'food_ingredient',
    approvalStatus: 'approved',
  },

  // ── 4. Natural & Organic Beverages (4 products, 16 images) ─────────────────
  {
    id: 'vn-banana-juice',
    name: 'Natural Banana Juice',
    slug: 'banana-juice',
    categorySlug: 'beverages',
    categoryName: 'Natural & Organic Beverages',
    shortDescription:
      'Creamy, smooth Sri Lankan banana beverage bottled fresh for convenient daily refreshment.',
    description:
      'Crafted from ripe Sri Lankan bananas for a naturally smooth and energising drink. Bottled under hygienic food-safety standards for retail supermarkets, cafes, and hospitality venues.',
    ingredients: 'Sri Lankan Banana Pulp, Purified Water (final recipe pending lab sign-off).',
    productForm: 'Bottled Beverage',
    netWeight: '300ml',
    packagingDetails: 'Tamper-evident recyclable glass/PET retail bottle',
    variants: ['250ml Bottle', '300ml Bottle', '500ml Bottle', 'Case of 12'],
    storageInformation: 'Store cool. Refrigerate after opening and consume promptly.',
    nutritionalInformation:
      'Full nutritional panel & shelf life published after verified laboratory testing.',
    batchTraceability: 'Batch coded on cap/label with manufacturing date.',
    image: '/images/vitanature/products/beverages/banana-juice-pack.webp',
    imageAlt: 'Natural Banana Juice final bottle packaging',
    gallery: [
      '/images/vitanature/products/beverages/banana-juice-pack.webp',
      '/images/vitanature/products/beverages/banana-juice-1.webp',
      '/images/vitanature/products/beverages/banana-juice-2.webp',
      '/images/vitanature/products/beverages/banana-juice-3.webp',
    ],
    priceLkr: 650,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'ordinary_food',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-mango-juice',
    name: 'Tropical Mango Juice',
    slug: 'mango-juice',
    categorySlug: 'beverages',
    categoryName: 'Natural & Organic Beverages',
    shortDescription:
      'Rich, sun-ripened Sri Lankan mango juice packed in a sleek tamper-evident bottle.',
    description:
      'Bursting with the unmistakable aroma and sweetness of tropical Sri Lankan mangoes. Ideal served chilled at home, restaurants, resorts, and retail outlets.',
    ingredients: 'Sri Lankan Mango Pulp, Purified Water (final recipe pending lab sign-off).',
    productForm: 'Bottled Beverage',
    netWeight: '300ml',
    packagingDetails: 'Tamper-evident recyclable glass/PET retail bottle',
    variants: ['250ml Bottle', '300ml Bottle', '500ml Bottle', 'Case of 12'],
    storageInformation: 'Store cool. Refrigerate after opening and consume promptly.',
    nutritionalInformation:
      'Full nutritional panel & shelf life published after verified laboratory testing.',
    batchTraceability: 'Batch coded on cap/label with manufacturing date.',
    image: '/images/vitanature/products/beverages/mango-juice-pack.webp',
    imageAlt: 'Tropical Mango Juice final bottle packaging',
    gallery: [
      '/images/vitanature/products/beverages/mango-juice-pack.webp',
      '/images/vitanature/products/beverages/mango-juice-1.webp',
      '/images/vitanature/products/beverages/mango-juice-2.webp',
      '/images/vitanature/products/beverages/mango-juice-3.webp',
    ],
    priceLkr: 720,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'ordinary_food',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-papaya-juice',
    name: 'Fresh Papaya Juice',
    slug: 'papaya-juice',
    categorySlug: 'beverages',
    categoryName: 'Natural & Organic Beverages',
    shortDescription:
      'Refreshing, vibrant Sri Lankan papaya juice crafted for light, wholesome hydration.',
    description:
      'Smoothly blended ripe Sri Lankan papaya juice delivering a gentle tropical sweetness and vibrant natural colour. Ready to drink chilled for retail and hospitality service.',
    ingredients: 'Sri Lankan Papaya Pulp, Purified Water (final recipe pending lab sign-off).',
    productForm: 'Bottled Beverage',
    netWeight: '300ml',
    packagingDetails: 'Tamper-evident recyclable glass/PET retail bottle',
    variants: ['250ml Bottle', '300ml Bottle', '500ml Bottle', 'Case of 12'],
    storageInformation: 'Store cool. Refrigerate after opening and consume promptly.',
    nutritionalInformation:
      'Full nutritional panel & shelf life published after verified laboratory testing.',
    batchTraceability: 'Batch coded on cap/label with manufacturing date.',
    image: '/images/vitanature/products/beverages/papaya-juice-pack.webp',
    imageAlt: 'Fresh Papaya Juice final bottle packaging',
    gallery: [
      '/images/vitanature/products/beverages/papaya-juice-pack.webp',
      '/images/vitanature/products/beverages/papaya-juice-1.webp',
      '/images/vitanature/products/beverages/papaya-juice-2.webp',
      '/images/vitanature/products/beverages/papaya-juice-3.webp',
    ],
    priceLkr: 680,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'ordinary_food',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-pineapple-juice',
    name: 'Natural Pineapple Juice',
    slug: 'pineapple-juice',
    categorySlug: 'beverages',
    categoryName: 'Natural & Organic Beverages',
    shortDescription:
      'Crisp, tangy-sweet Sri Lankan pineapple juice bottled for refreshing tropical taste.',
    description:
      'Made from sun-ripened Sri Lankan pineapples for a bright, invigorating tropical drink. Perfect chilled on its own or as a base for mocktails and hospitality beverages.',
    ingredients: 'Sri Lankan Pineapple Juice, Purified Water (final recipe pending lab sign-off).',
    productForm: 'Bottled Beverage',
    netWeight: '300ml',
    packagingDetails: 'Tamper-evident recyclable glass/PET retail bottle',
    variants: ['250ml Bottle', '300ml Bottle', '500ml Bottle', 'Case of 12'],
    storageInformation: 'Store cool. Refrigerate after opening and consume promptly.',
    nutritionalInformation:
      'Full nutritional panel & shelf life published after verified laboratory testing.',
    batchTraceability: 'Batch coded on cap/label with manufacturing date.',
    image: '/images/vitanature/products/beverages/pine-juice-pack.webp',
    imageAlt: 'Natural Pineapple Juice final bottle packaging',
    gallery: [
      '/images/vitanature/products/beverages/pine-juice-pack.webp',
      '/images/vitanature/products/beverages/pine-juice-1.webp',
      '/images/vitanature/products/beverages/pine-juice-2.webp',
      '/images/vitanature/products/beverages/pine-juice-3.webp',
    ],
    priceLkr: 700,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'ordinary_food',
    approvalStatus: 'approved',
  },

  // ── 5. Dried Leafy Vegetables & Green Nutrition (5 products, 18 images) ────
  {
    id: 'vn-curry-leaf-powder',
    name: 'Curry Leaf (Karapincha) Powder',
    slug: 'curry-leaf-powder',
    categorySlug: 'green-nutrition',
    categoryName: 'Dried Leafy Vegetables & Green Nutrition',
    shortDescription:
      'Aromatic dried Sri Lankan karapincha leaf powder for everyday cooking and green nutrition.',
    description:
      'Carefully washed, shade-dried, and finely milled Sri Lankan curry leaves (karapincha). Convenient for traditional curries, soups, rice dishes, herbal drinks, and value-added food blends.',
    ingredients: '100% Dried Sri Lankan Curry Leaves (Murraya koenigii).',
    productForm: 'Fine Leaf Powder',
    netWeight: '200g',
    packagingDetails: 'Airtight light-protective retail jar / barrier pouch',
    variants: ['100g Jar', '200g Jar', '500g Pouch', 'Bulk Export Pack'],
    storageInformation: 'Store tightly sealed in a cool, dry, dark place.',
    nutritionalInformation:
      'Traditional culinary leafy green ingredient. Lab nutritional profile published upon confirmation.',
    batchTraceability: 'Batch coded with harvest lot & processing date.',
    image: '/images/vitanature/products/green-nutrition/curry-leaf-pack.webp',
    imageAlt: 'Curry Leaf Powder final packaging',
    gallery: [
      '/images/vitanature/products/green-nutrition/curry-leaf-pack.webp',
      '/images/vitanature/products/green-nutrition/curry-leaf-1.webp',
      '/images/vitanature/products/green-nutrition/curry-leaf-2.webp',
      '/images/vitanature/products/green-nutrition/curry-leaf-3.webp',
      '/images/vitanature/products/green-nutrition/curry-leaf-4.webp',
    ],
    priceLkr: 1250,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'food_ingredient',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-gotukola-powder',
    name: 'Gotukola Leaf Powder',
    slug: 'gotukola-powder',
    categorySlug: 'green-nutrition',
    categoryName: 'Dried Leafy Vegetables & Green Nutrition',
    shortDescription:
      'Pure dried Sri Lankan gotukola powder crafted for porridge, smoothies, and daily greens.',
    description:
      'Sourced from fresh Sri Lankan gotukola leaves, gently dehydrated to retain natural green colour and earthy aroma. Easy to stir into herbal porridge (kenda), smoothies, soups, and recipes.',
    ingredients: '100% Dried Sri Lankan Gotukola Leaves (Centella asiatica).',
    productForm: 'Fine Leaf Powder',
    netWeight: '200g',
    packagingDetails: 'Airtight light-protective retail jar / barrier pouch',
    variants: ['100g Jar', '200g Jar', '500g Pouch', 'Bulk Export Pack'],
    storageInformation: 'Store tightly sealed in a cool, dry, dark place.',
    nutritionalInformation:
      'Natural plant-based leafy ingredient. Verified nutritional data published upon laboratory testing.',
    batchTraceability: 'Batch coded with harvest lot & processing date.',
    image: '/images/vitanature/products/green-nutrition/gotukola-pack.webp',
    imageAlt: 'Gotukola Powder final packaging',
    gallery: [
      '/images/vitanature/products/green-nutrition/gotukola-pack.webp',
      '/images/vitanature/products/green-nutrition/gotukola-1.webp',
      '/images/vitanature/products/green-nutrition/gotukola-2.webp',
      '/images/vitanature/products/green-nutrition/gotukola-3.webp',
    ],
    priceLkr: 1350,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'food_ingredient',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-moringa-leaf-powder',
    name: 'Moringa (Murunga) Leaf Powder',
    slug: 'moringa-leaf-powder',
    categorySlug: 'green-nutrition',
    categoryName: 'Dried Leafy Vegetables & Green Nutrition',
    shortDescription:
      'Nutrient-dense Sri Lankan moringa leaf powder ideal for smoothies, teas, and wellness blends.',
    description:
      'Gently dried and finely milled Sri Lankan moringa (murunga) leaves preserving their deep green hue and earthy taste. Popular across domestic health stores and international export markets.',
    ingredients: '100% Dried Sri Lankan Moringa Leaves (Moringa oleifera).',
    productForm: 'Fine Leaf Powder',
    netWeight: '200g',
    packagingDetails: 'Airtight light-protective retail jar / barrier pouch',
    variants: ['100g Jar', '200g Jar', '500g Pouch', 'Bulk Export Pack'],
    storageInformation: 'Store tightly sealed in a cool, dry, dark place.',
    nutritionalInformation:
      'Natural green leaf food ingredient. Verified nutritional profile published upon laboratory testing.',
    batchTraceability: 'Batch coded with harvest lot & processing date.',
    image: '/images/vitanature/products/green-nutrition/moringa-pack.webp',
    imageAlt: 'Moringa Leaf Powder final packaging',
    gallery: [
      '/images/vitanature/products/green-nutrition/moringa-pack.webp',
      '/images/vitanature/products/green-nutrition/moringa-1.webp',
      '/images/vitanature/products/green-nutrition/moringa-2.webp',
      '/images/vitanature/products/green-nutrition/moringa-3.webp',
    ],
    priceLkr: 1650,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'food_ingredient',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-dried-leafy-vegetable-powder',
    name: 'Dried Leafy Vegetable Powder',
    slug: 'dried-leafy-vegetable-powder',
    categorySlug: 'green-nutrition',
    categoryName: 'Dried Leafy Vegetables & Green Nutrition',
    shortDescription:
      'Balanced Sri Lankan dried leafy green powder for soups, porridges, and daily nutrition.',
    description:
      'A convenient shelf-stable blend of carefully dehydrated Sri Lankan leafy greens milled into a fine powder. Formulated for easy daily incorporation into soups, drinks, and culinary recipes.',
    ingredients: 'Selected Dried Sri Lankan Leafy Vegetables (exact ratio on label).',
    productForm: 'Fine Green Powder',
    netWeight: '200g',
    packagingDetails: 'Airtight light-protective retail jar / barrier pouch',
    variants: ['100g Jar', '200g Jar', '500g Pouch', 'Bulk Export Pack'],
    storageInformation: 'Store tightly sealed in a cool, dry, dark place.',
    nutritionalInformation:
      'Natural food ingredient. Verified nutritional profile published upon laboratory testing.',
    batchTraceability: 'Batch coded with blending lot & processing date.',
    image: '/images/vitanature/products/green-nutrition/leafy-veg-pack.webp',
    imageAlt: 'Dried Leafy Vegetable Powder final packaging',
    gallery: [
      '/images/vitanature/products/green-nutrition/leafy-veg-pack.webp',
      '/images/vitanature/products/green-nutrition/leafy-veg-1.webp',
      '/images/vitanature/products/green-nutrition/leafy-veg-2.webp',
    ],
    priceLkr: 1450,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'food_ingredient',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-vegetable-nutritional-blend',
    name: 'Vegetable-Based Nutritional Ingredients Powder',
    slug: 'vegetable-nutritional-blend',
    categorySlug: 'green-nutrition',
    categoryName: 'Dried Leafy Vegetables & Green Nutrition',
    shortDescription:
      'Wholesome vegetable-based green blend designed for foodservice, retail, and export ingredients.',
    description:
      'Developed as a versatile vegetable-based nutritional ingredient powder using locally sourced Sri Lankan greens and vegetables. Ideal for commercial food preparation, smoothies, and private-label blends.',
    ingredients: 'Selected Dehydrated Sri Lankan Vegetables & Leafy Greens.',
    productForm: 'Green Blend Powder',
    netWeight: '200g',
    packagingDetails: 'Airtight light-protective retail jar / barrier pouch',
    variants: ['150g Jar', '200g Jar', '500g Chef Pack', 'Bulk Export Pack'],
    storageInformation: 'Store tightly sealed in a cool, dry, dark place.',
    nutritionalInformation:
      'Natural vegetable-based food ingredient. Verified nutritional table published upon laboratory confirmation.',
    batchTraceability: 'Batch coded with blending lot & processing date.',
    image: '/images/vitanature/products/green-nutrition/veg-blend-pack.webp',
    imageAlt: 'Vegetable-Based Nutritional Ingredients Powder final packaging',
    gallery: [
      '/images/vitanature/products/green-nutrition/veg-blend-pack.webp',
      '/images/vitanature/products/green-nutrition/veg-blend-1.webp',
    ],
    priceLkr: 1550,
    currency: 'LKR',
    marketAvailability: 'both',
    publicationStatus: 'published',
    regulatoryCategory: 'food_ingredient',
    approvalStatus: 'approved',
  },

  // ── 6. Herbal & Natural Wellness (3 products, 3 images) ────────────────────
  {
    id: 'vn-traditional-herbal-powder',
    name: 'Traditional Herbal Powder',
    slug: 'traditional-herbal-powder',
    categorySlug: 'herbal-wellness',
    categoryName: 'Herbal & Natural Wellness',
    shortDescription:
      'Traditional Sri Lankan plant-based herbal powder prepared under strict quality standards.',
    description:
      'Carefully sourced traditional Sri Lankan botanical ingredients cleaned, dried, and finely milled for culinary and general wellness use. Subject to regulatory review prior to commercial retail release.',
    ingredients: 'Selected Traditional Sri Lankan Botanicals (confirmed on final label).',
    productForm: 'Herbal Powder',
    netWeight: '150g',
    packagingDetails: 'Sealed moisture-barrier retail pouch / amber jar',
    variants: ['100g Pouch', '150g Pack', '500g Wholesale'],
    storageInformation: 'Store tightly sealed in a cool, dry place away from sunlight.',
    nutritionalInformation:
      'Presented as a traditional plant-based food/wellness ingredient without therapeutic disease claims.',
    batchTraceability: 'Batch coded with sourcing lot & expiry date.',
    image: '/images/vitanature/products/herbal-wellness/trad-herbal.webp',
    imageAlt: 'Traditional Herbal Powder',
    gallery: ['/images/vitanature/products/herbal-wellness/trad-herbal.webp'],
    priceLkr: 1500,
    currency: 'LKR',
    marketAvailability: 'pending_confirmation',
    publicationStatus: 'published',
    regulatoryCategory: 'herbal_wellness',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-herbal-culinary-ingredients',
    name: 'Herbal Culinary Ingredients',
    slug: 'herbal-culinary-ingredients',
    categorySlug: 'herbal-wellness',
    categoryName: 'Herbal & Natural Wellness',
    shortDescription:
      'Aromatic Sri Lankan herbal culinary ingredients ideal for home kitchens and hospitality.',
    description:
      'Natural plant-based Sri Lankan herbal ingredients crafted to elevate everyday cooking, herbal infusions, and specialty food recipes while preserving authentic island aroma.',
    ingredients: 'Selected Dried Sri Lankan Culinary Herbs & Botanicals.',
    productForm: 'Herbal Culinary Blend',
    netWeight: '150g',
    packagingDetails: 'Sealed moisture-barrier retail pouch / amber jar',
    variants: ['100g Pouch', '150g Pack', '500g Wholesale'],
    storageInformation: 'Store tightly sealed in a cool, dry place away from sunlight.',
    nutritionalInformation:
      'Culinary food ingredient. Full specification published following regulatory confirmation.',
    batchTraceability: 'Batch coded with sourcing lot & expiry date.',
    image: '/images/vitanature/products/herbal-wellness/herbal-culinary.webp',
    imageAlt: 'Herbal Culinary Ingredients',
    gallery: ['/images/vitanature/products/herbal-wellness/herbal-culinary.webp'],
    priceLkr: 1400,
    currency: 'LKR',
    marketAvailability: 'pending_confirmation',
    publicationStatus: 'published',
    regulatoryCategory: 'herbal_wellness',
    approvalStatus: 'approved',
  },
  {
    id: 'vn-plant-based-wellness-blend',
    name: 'Plant-Based Wellness Blend',
    slug: 'plant-based-wellness-blend',
    categorySlug: 'herbal-wellness',
    categoryName: 'Herbal & Natural Wellness',
    shortDescription:
      'Balanced Sri Lankan plant-based botanical blend formulated for everyday natural living.',
    description:
      'A thoughtfully curated blend of Sri Lankan botanical leaves and natural ingredients designed for daily wellness beverages and recipes. Managed under strict MCS VitaNature quality and regulatory review.',
    ingredients: 'Curated Sri Lankan Plant-Based Botanicals (confirmed on final label).',
    productForm: 'Wellness Blend Powder',
    netWeight: '150g',
    packagingDetails: 'Sealed moisture-barrier retail pouch / amber jar',
    variants: ['100g Pouch', '150g Pack', '500g Wholesale'],
    storageInformation: 'Store tightly sealed in a cool, dry place away from sunlight.',
    nutritionalInformation:
      'General plant-based wellness ingredient without unverified medicinal claims.',
    batchTraceability: 'Batch coded with sourcing lot & expiry date.',
    image: '/images/vitanature/products/herbal-wellness/plant-wellness.webp',
    imageAlt: 'Plant-Based Wellness Blend',
    gallery: ['/images/vitanature/products/herbal-wellness/plant-wellness.webp'],
    priceLkr: 1750,
    currency: 'LKR',
    marketAvailability: 'pending_confirmation',
    publicationStatus: 'published',
    regulatoryCategory: 'herbal_wellness',
    approvalStatus: 'approved',
  },
];

export function getVitaNatureCategoryBySlug(
  slug: string
): VitaNatureCategory | undefined {
  return VITANATURE_CATEGORIES.find((c) => c.slug === slug);
}

export function getVitaNatureProductBySlug(
  slug: string
): VitaNatureProduct | undefined {
  return INITIAL_VITANATURE_PRODUCTS.find((p) => p.slug === slug);
}

export function getVitaNatureProductsByCategory(
  categorySlug: string
): VitaNatureProduct[] {
  return INITIAL_VITANATURE_PRODUCTS.filter(
    (p) => p.categorySlug === categorySlug
  );
}
