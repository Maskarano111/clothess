import type {
  CategoryShowcase,
  CustomerReview,
  Product,
  SocialChannel,
} from '../types/boutique';

export const BOUTIQUE_CONTACT = {
  brandName: "Frem's Exclusives",
  curatorName: 'Maame Frempah',
  phoneDisplay: '+233 20 845 9210',
  whatsappDigits: '233208459210',
  city: 'Accra, Ghana',
  hours: 'Mon – Sat · 9:00 AM – 7:30 PM GMT',
  deliveryPromise: 'Same-day Accra dispatch · 24–48 hr nationwide courier across Ghana',
} as const;

export const HERO_MEDIA = {
  boutiqueSalon: '/src/assets/images/hero_luxury_boutique_1798544213836.jpg',
};

export const PRODUCTS: Product[] = [
  {
    id: 'champagne-sculpted-stiletto',
    name: 'Aurelia Champagne Stiletto',
    category: 'heels',
    categoryLabel: 'Luxury Heels',
    price: 950,
    priceNote: 'Ask for Price / Order',
    rating: 5.0,
    reviewCount: 48,
    isNewArrival: true,
    editionLabel: 'New Arrival',
    image: '/src/assets/images/heels_champagne_stiletto_1798544213297.jpg',
    shortDescription: 'Metallic champagne and rose-gold pointed-toe ankle-strap stiletto.',
    description:
      'Sculpted in dual-tone champagne and rose-gold metallic calfskin with a slender 105mm heel and cushioned lambskin insole built for gala evenings and bridal receptions.',
    materials: 'Metallic Italian calfskin, brushed brass buckle, leather sole',
    sizes: ['EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    colors: [
      { name: 'Champagne Gold', hex: '#D4AF37' },
      { name: 'Rose Blush', hex: '#D99B9B' },
      { name: 'Midnight Noir', hex: '#181118' },
    ],
    tags: ['stiletto', 'bridal', 'gold', 'pointed-toe', 'evening', 'heels'],
  },
  {
    id: 'fuchsia-crystal-sandal',
    name: 'Velvet Fuchsia Crystal Pump',
    category: 'heels',
    categoryLabel: 'Luxury Heels',
    price: 1080,
    priceNote: 'Ask for Price / Order',
    rating: 4.9,
    reviewCount: 36,
    isNewArrival: true,
    editionLabel: 'Signature Drop',
    image: '/src/assets/images/heels_magenta_strappy_1798544213330.jpg',
    shortDescription: 'Deep magenta silk-satin strappy evening heel with crystal buckle.',
    description:
      'Command the room in luminous magenta duchesse satin framed by delicate asymmetric straps and a hand-set pavé crystal ankle clasp.',
    materials: 'Silk duchesse satin, pavé crystal clasp, suede-lined footbed',
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    colors: [
      { name: 'Vibrant Fuchsia', hex: '#E0115F' },
      { name: 'Deep Plum', hex: '#3B0F2E' },
      { name: 'Champagne Ivory', hex: '#EFE4D4' },
    ],
    tags: ['fuchsia', 'satin', 'strappy', 'crystal', 'party', 'sandals', 'heels'],
  },
  {
    id: 'noir-chevron-top-handle',
    name: 'Noir Chevron Chain Top-Handle',
    category: 'bags',
    categoryLabel: 'Stylish Bags',
    price: 1350,
    priceNote: 'Ask for Price / Order',
    rating: 5.0,
    reviewCount: 62,
    isNewArrival: false,
    editionLabel: 'Bestseller',
    image: '/src/assets/images/bag_noir_quilted_1798544215716.jpg',
    shortDescription: 'Quilted black calfskin top-handle handbag with gold chain strap.',
    description:
      'Structured chevron-quilted calfskin finished with polished champagne-gold hardware, convertible braided chain shoulder strap, and organized suede interior.',
    materials: 'Full-grain chevron-quilted leather, gold-tone clasp, microfiber suede lining',
    sizes: ['Medium (26cm)', 'Large (30cm)'],
    colors: [
      { name: 'Obsidian Black', hex: '#141114' },
      { name: 'Burgundy Plum', hex: '#521633' },
      { name: 'Warm Ivory', hex: '#F4ECE1' },
    ],
    tags: ['quilted', 'handbag', 'chain', 'leather', 'top-handle', 'bags'],
  },
  {
    id: 'rose-quartz-tote-clutch',
    name: 'Rose Quartz Tote & Clutch Duo',
    category: 'bags',
    categoryLabel: 'Stylish Bags',
    price: 1220,
    priceNote: 'Ask for Price / Order',
    rating: 4.9,
    reviewCount: 29,
    isNewArrival: true,
    editionLabel: 'New Arrival',
    image: '/src/assets/images/bag_blush_structured_1798544215319.jpg',
    shortDescription: 'Structured blush pebbled-leather mini tote paired with gold clutch.',
    description:
      'Day-to-dinner versatility: a structured dusty-rose structured tote paired with a gleaming metallic champagne envelope clutch, available individually or as a curated duo.',
    materials: 'Pebbled calfskin leather, metallic nappa clutch, detachable gold chain',
    sizes: ['Mini Tote Only', 'Gold Clutch Only', 'Complete Duo Set'],
    colors: [
      { name: 'Dusty Rose & Gold', hex: '#C7958E' },
      { name: 'Blush Pink', hex: '#F3C6D3' },
      { name: 'Espresso Tan', hex: '#5E4032' },
    ],
    tags: ['tote', 'clutch', 'blush', 'rose', 'duo', 'bags'],
  },
  {
    id: 'midnight-plum-unisex-set',
    name: 'Midnight Plum Tailored Unisex Set',
    category: 'clothing',
    categoryLabel: 'Unisex Clothing',
    price: 1480,
    priceNote: 'Ask for Price / Order',
    rating: 5.0,
    reviewCount: 41,
    isNewArrival: false,
    editionLabel: 'Atelier Edit',
    image: '/src/assets/images/clothing_unisex_tailored_1798544215506.jpg',
    shortDescription: 'Architectural double-breasted plum blazer and relaxed pleated trouser.',
    description:
      'Cut for an effortlessly sharp unisex silhouette in breathable tropical-weight wool blend, styled over a fine-gauge ivory mock-neck knit for boardroom or evening wear.',
    materials: 'Tropical wool-viscose suiting, matte horn buttons, cupro lining',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Deep Midnight Plum', hex: '#281024' },
      { name: 'Charcoal Slate', hex: '#343238' },
      { name: 'Soft Ivory', hex: '#F5F0E8' },
    ],
    tags: ['unisex', 'blazer', 'suit', 'matching set', 'tailored', 'clothing'],
  },
  {
    id: 'atelier-ivory-outerwear-capsule',
    name: 'Atelier Ivory & Camel Outerwear Edit',
    category: 'clothing',
    categoryLabel: 'Unisex Clothing',
    price: 1190,
    priceNote: 'Ask for Price / Order',
    rating: 4.8,
    reviewCount: 24,
    isNewArrival: true,
    editionLabel: 'Limited Run',
    image: '/src/assets/images/hero_luxury_boutique_1798544213836.jpg',
    imagePosition: 'object-right scale-[1.85] origin-[96%_54%] group-hover:scale-[1.95]',
    shortDescription: 'Contemporary unisex draped trench and structured wool-blend blazer.',
    description:
      'Curated from our signature boutique rail—fluid, seasonless unisex outerwear tailored with clean peak lapels and tonal satin piping for elevated everyday layering.',
    materials: 'Brushed cotton-wool twill, satin interior trim, relaxed unisex cut',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Atelier Ivory', hex: '#F2EAE0' },
      { name: 'Warm Camel', hex: '#C3A382' },
      { name: 'Noir Black', hex: '#1A171A' },
    ],
    tags: ['unisex', 'trench', 'outerwear', 'jacket', 'streetwear', 'clothing'],
  },
];

export const FEATURED_CATEGORIES: CategoryShowcase[] = [
  {
    id: 'heels',
    title: 'Luxury Heels',
    subtitle: 'Stilettos, Sandals, Bridal & Statement Footwear',
    highlights: 'Pointed-toe metallics · Crystal evening pumps',
    image: '/src/assets/images/heels_champagne_stiletto_1798544213297.jpg',
  },
  {
    id: 'bags',
    title: 'Stylish Bags',
    subtitle: 'Handbags, Crossbodies, Totes & Luxury Clutches',
    highlights: 'Quilted chain leather · Day-to-night duos',
    image: '/src/assets/images/bag_noir_quilted_1798544215716.jpg',
  },
  {
    id: 'clothing',
    title: 'Unisex Clothing',
    subtitle: 'Chic Outerwear, Everyday Sets & Contemporary Apparel',
    highlights: 'Tailored blazers · Elevated unisex layers',
    image: '/src/assets/images/clothing_unisex_tailored_1798544215506.jpg',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Abena Mensah-Bonsu',
    location: 'East Legon, Accra',
    purchasedItem: 'Aurelia Champagne Stiletto',
    rating: 5,
    quote:
      'Ordered via WhatsApp at 11 AM and my stilettos arrived in East Legon before 4 PM. The metallic finish looks even more striking in person and stayed comfortable all evening.',
  },
  {
    id: 'rev-2',
    author: 'Kojo & Efua Boateng',
    location: 'Kumasi, Ashanti Region',
    purchasedItem: 'Midnight Plum Tailored Unisex Set',
    rating: 5,
    quote:
      'Maame Frempah guided us on sizing over WhatsApp and packed our matching sets with real care. Delivery to Kumasi took under 30 hours and the tailoring is genuinely boutique grade.',
  },
  {
    id: 'rev-3',
    author: 'Nana Ama Osei-Tutu',
    location: 'Airport Residential, Accra',
    purchasedItem: 'Noir Chevron Chain Top-Handle',
    rating: 5,
    quote:
      'The leather weight, gold clasp, and structured stitching rival designer pieces at three times the price. Frem’s Exclusives is my first stop before every major event.',
  },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'ig-main',
    platform: 'Instagram',
    handle: '@Maame_Akosua_Fremah',
    url: 'https://instagram.com/Maame_Akosua_Fremah',
    caption: 'Weekly luxury heel unboxings & styling reels',
    image: '/src/assets/images/heels_magenta_strappy_1798544213330.jpg',
  },
  {
    id: 'fb-main',
    platform: 'Facebook',
    handle: '@Maamefremah',
    url: 'https://facebook.com/Maamefremah',
    caption: 'Full catalog drops & client lookbook albums',
    image: '/src/assets/images/bag_blush_structured_1798544215319.jpg',
  },
  {
    id: 'tt-one',
    platform: 'TikTok',
    handle: '@maamefremah020',
    url: 'https://tiktok.com/@maamefremah020',
    caption: 'Close-up leather checks & outfit transitions',
    image: '/src/assets/images/clothing_unisex_tailored_1798544215506.jpg',
  },
  {
    id: 'tt-two',
    platform: 'TikTok',
    handle: '@MaamefremahRich',
    url: 'https://tiktok.com/@MaamefremahRich',
    caption: 'Behind-the-scenes packaging & new arrivals',
    image: '/src/assets/images/bag_noir_quilted_1798544215716.jpg',
  },
];
