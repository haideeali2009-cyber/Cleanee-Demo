import { Service, ExtraService } from '../types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'residential',
    name: 'Residential Cleaning',
    description: 'Thorough house cleaning including dusting, vacuuming, mopping, and general surface sanitization.',
    startingPrice: 119,
    category: 'residential',
    icon: 'Home'
  },
  {
    id: 'commercial',
    name: 'Commercial Cleaning',
    description: 'Comprehensive cleaning solutions for businesses, showrooms, warehouses, and commercial spaces.',
    startingPrice: 249,
    category: 'commercial',
    icon: 'Building2'
  },
  {
    id: 'airbnb',
    name: 'Airbnb Turnover Cleaning',
    description: 'Lightning-fast, spotless turnover cleaning with hotel-grade bed making and restocking checks.',
    startingPrice: 139,
    category: 'specialty',
    icon: 'KeyRound'
  },
  {
    id: 'deep',
    name: 'Deep Cleaning',
    description: 'Intense, detailed cleaning targeting neglected spots, baseboards, vents, and heavy grime.',
    startingPrice: 199,
    category: 'residential',
    icon: 'Sparkles'
  },
  {
    id: 'move-in',
    name: 'Move-In Cleaning',
    description: 'Sanitizing every cabinet, closet, and drawer so your new home is perfectly fresh before you move.',
    startingPrice: 159,
    category: 'residential',
    icon: 'PackageOpen'
  },
  {
    id: 'move-out',
    name: 'Move-Out Cleaning',
    description: 'Deposit-back guarantee cleaning covering appliances, fixtures, and comprehensive detailing.',
    startingPrice: 169,
    category: 'residential',
    icon: 'LogOut'
  },
  {
    id: 'office',
    name: 'Office Cleaning',
    description: 'Keep your team productive with immaculate workspaces, sanitized desks, and spotless meeting rooms.',
    startingPrice: 149,
    category: 'commercial',
    icon: 'Briefcase'
  },
  {
    id: 'carpet',
    name: 'Carpet Cleaning',
    description: 'Hot-water extraction and eco-friendly deep stain removal to restore and sanitize carpets.',
    startingPrice: 89,
    category: 'specialty',
    icon: 'Wind'
  },
  {
    id: 'window',
    name: 'Window Cleaning',
    description: 'Streak-free interior and exterior window cleaning for crystal-clear views and enhanced light.',
    startingPrice: 79,
    category: 'specialty',
    icon: 'Sun'
  },
  {
    id: 'kitchen',
    name: 'Kitchen Cleaning',
    description: 'Degreasing stove tops, polishing stainless steel, sanitizing counters, and cleaning appliances.',
    startingPrice: 99,
    category: 'residential',
    icon: 'Utensils'
  },
  {
    id: 'bathroom',
    name: 'Bathroom Sanitization',
    description: 'Deep disinfection of toilets, tubs, showers, tiles, mirrors, and elimination of mold/mildew.',
    startingPrice: 69,
    category: 'residential',
    icon: 'Droplets'
  },
  {
    id: 'laundry',
    name: 'Laundry Services',
    description: 'Professional wash, dry, and fold services with premium organic detergents.',
    startingPrice: 49,
    category: 'specialty',
    icon: 'Shirt'
  },
  {
    id: 'post-construction',
    name: 'Post Construction Cleaning',
    description: 'Meticulous dust extraction, paint spot removal, and detailed polishing after renovations.',
    startingPrice: 299,
    category: 'specialty',
    icon: 'Hammer'
  },
  {
    id: 'pressure-washing',
    name: 'Pressure Washing',
    description: 'High-power washing for driveways, patios, siding, and decks to remove dirt, mold, and moss.',
    startingPrice: 129,
    category: 'specialty',
    icon: 'Waves'
  },
  {
    id: 'floor-polishing',
    name: 'Floor Polishing',
    description: 'Stripping, waxing, and premium high-gloss buffing for hardwood, tile, or marble floors.',
    startingPrice: 179,
    category: 'specialty',
    icon: 'Layers'
  },
  {
    id: 'disinfection',
    name: 'Disinfection Services',
    description: 'Hospital-grade electro-static mist spraying to eliminate 99.9% of bacteria and viruses.',
    startingPrice: 109,
    category: 'specialty',
    icon: 'ShieldAlert'
  }
];

export const EXTRAS_DATA: ExtraService[] = [
  { id: 'oven', name: 'Inside Oven', price: 35, icon: 'Flame' },
  { id: 'fridge', name: 'Inside Fridge', price: 30, icon: 'IceCream' },
  { id: 'laundry', name: 'Laundry Load', price: 25, icon: 'Shirt' },
  { id: 'windows', name: 'Interior Windows', price: 40, icon: 'Sun' },
  { id: 'pet-hair', name: 'Pet Hair Removal', price: 20, icon: 'Smile' }
];
