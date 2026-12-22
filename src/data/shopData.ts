import {
  Category,
  FeaturePillar,
  PetService,
  Product,
  Review,
} from '../types';

export const HERO_DOG_CAT_IMAGE =
  '/src/assets/images/pawfect_hero_dog_cat_1797938564429.jpg';
export const ABOUT_SHOP_IMAGE =
  '/src/assets/images/hero_pet_shop_1797938382063.jpg';
export const GROOMING_STUDIO_IMAGE =
  '/src/assets/images/studio_grooming_scene_1797938383648.jpg';

export const CATEGORIES: Category[] = [
  {
    id: 'dog-food',
    name: 'Dog Food',
    subtitle: 'Air-dried & grain-free recipes',
    icon: 'fa-solid fa-bone',
    bgClass: 'bg-[#FCE8DC]/70 hover:bg-[#FCE8DC]',
    borderClass: 'border-[#EFD2C1]',
    iconBgClass: 'bg-[#FFFFFF]',
    iconColorClass: 'text-[#8C472D]',
  },
  {
    id: 'cat-food',
    name: 'Cat Food',
    subtitle: 'Moisture-rich pates & kibble',
    icon: 'fa-solid fa-fish',
    bgClass: 'bg-[#EDE7F6]/75 hover:bg-[#EDE7F6]',
    borderClass: 'border-[#D9CFE8]',
    iconBgClass: 'bg-[#FFFFFF]',
    iconColorClass: 'text-[#544075]',
  },
  {
    id: 'toys',
    name: 'Toys',
    subtitle: 'Soft plush & braided ropes',
    icon: 'fa-solid fa-volleyball',
    bgClass: 'bg-[#E2F1EA]/75 hover:bg-[#E2F1EA]',
    borderClass: 'border-[#C5DFD3]',
    iconBgClass: 'bg-[#FFFFFF]',
    iconColorClass: 'text-[#245746]',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    subtitle: 'Collars, leashes & bowls',
    icon: 'fa-solid fa-ribbon',
    bgClass: 'bg-[#F6EDE2]/80 hover:bg-[#F6EDE2]',
    borderClass: 'border-[#E5D7C6]',
    iconBgClass: 'bg-[#FFFFFF]',
    iconColorClass: 'text-[#755336]',
  },
  {
    id: 'grooming',
    name: 'Grooming',
    subtitle: 'Gentle washes & coat brushes',
    icon: 'fa-solid fa-pump-soap',
    bgClass: 'bg-[#E2F1EA]/75 hover:bg-[#E2F1EA]',
    borderClass: 'border-[#C5DFD3]',
    iconBgClass: 'bg-[#FFFFFF]',
    iconColorClass: 'text-[#245746]',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    subtitle: 'Daily vitamins & calming drops',
    icon: 'fa-solid fa-heart-pulse',
    bgClass: 'bg-[#EDE7F6]/75 hover:bg-[#EDE7F6]',
    borderClass: 'border-[#D9CFE8]',
    iconBgClass: 'bg-[#FFFFFF]',
    iconColorClass: 'text-[#544075]',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'salmon-oat-kibble',
    name: 'Pacific Salmon & Oat Dog Food',
    category: 'dog-food',
    categoryName: 'Dog Food',
    price: 34,
    rating: 4.9,
    reviewsCount: 142,
    unit: '4 lb pouch',
    description:
      'Slow-baked small-batch kibble with wild Pacific salmon, whole steel-cut oats, and kelp for shiny coats and easy digestion.',
    image: '/src/assets/images/product_dog_food_1797938382505.jpg',
    imageAlt: 'Kraft pouch of natural salmon dog food beside a speckled ceramic bowl',
  },
  {
    id: 'coastal-sardine-pate',
    name: 'Coastal Sardine Cat Pate',
    category: 'cat-food',
    categoryName: 'Cat Food',
    price: 22,
    rating: 4.8,
    reviewsCount: 98,
    unit: '6 × 3 oz tins',
    description:
      'Grain-free wet cat food blended with whole sardines, pasture-raised poultry broth, and natural taurine for daily hydration.',
    image: '/src/assets/images/product_cat_feast_1797938381807.jpg',
    imageAlt: 'Sage aluminum cat food tins beside a shallow ceramic dish on stone',
  },
  {
    id: 'pastel-play-trio',
    name: 'Pastel Playtime Toy Trio',
    category: 'toys',
    categoryName: 'Toys',
    price: 28,
    rating: 4.9,
    reviewsCount: 86,
    unit: '3-piece bundle',
    description:
      'Includes a braided mint cotton rope ball, a soft peach knitted plush bone, and a quiet lavender wool felt mouse.',
    image: '/src/assets/images/product_pet_toys_1797938566220.jpg',
    imageAlt: 'Mint rope ball, peach knitted plush bone, and lavender felt mouse toys on stone',
  },
  {
    id: 'leather-collar-leash',
    name: 'Bridle Leather Collar & Rope Leash',
    category: 'accessories',
    categoryName: 'Accessories',
    price: 68,
    rating: 5.0,
    reviewsCount: 74,
    unit: 'Adjustable set',
    description:
      'Vegetable-tanned cognac leather collar with brushed solid brass hardware paired with a 6 ft forest cotton rope leash.',
    image: '/src/assets/images/product_leash_set_1797938381273.jpg',
    imageAlt: 'Handcrafted leather dog collar and coiled forest-green rope leash on linen',
  },
  {
    id: 'oat-grooming-set',
    name: 'Oat & Chamomile Grooming Kit',
    category: 'grooming',
    categoryName: 'Grooming',
    price: 46,
    rating: 4.8,
    reviewsCount: 112,
    unit: 'Shampoo, balm & brush',
    description:
      'Soothing colloidal oatmeal wash in amber glass, protective beeswax paw balm, and a soft beechwood bristle brush.',
    image: '/src/assets/images/product_grooming_kit_1797938383417.jpg',
    imageAlt: 'Amber glass pet shampoo bottle, paw balm tin, wooden brush, and folded mint towel',
  },
  {
    id: 'daily-wellness-chews',
    name: 'Daily Omega Chews & Vitamin Drops',
    category: 'healthcare',
    categoryName: 'Healthcare',
    price: 38,
    rating: 4.9,
    reviewsCount: 65,
    unit: '60 chews + 2 oz drops',
    description:
      'Vet-formulated salmon oil soft chews and gentle botanical vitamin drops supporting joint comfort, immunity, and skin health.',
    image: '/src/assets/images/product_healthcare_drops_1797938566639.jpg',
    imageAlt: 'Frosted glass jar of pet wellness chews beside an amber dropper bottle on mint stone',
  },
];

export const SERVICES: PetService[] = [
  {
    id: 'pet-grooming',
    name: 'Pet Grooming',
    priceLabel: 'From $55',
    duration: '60–90 min',
    icon: 'fa-solid fa-scissors',
    toneClass: 'bg-[#E2F1EA] text-[#245746]',
    description:
      'Calm, cage-free baths using colloidal oat shampoo, gentle blow-drying, breed-specific trims, nail buffing, and ear care.',
    highlights: ['One-on-one gentle handling', 'Sensitive-skin botanical rinses'],
  },
  {
    id: 'veterinary-care',
    name: 'Veterinary Care',
    priceLabel: 'From $65',
    duration: '30–45 min',
    icon: 'fa-solid fa-stethoscope',
    toneClass: 'bg-[#EDE7F6] text-[#544075]',
    description:
      'Preventive wellness exams, core vaccinations, microchipping, nutrition counseling, and dental checkups with licensed vets.',
    highlights: ['Licensed partner veterinarians', 'Personalized diet plans'],
  },
  {
    id: 'pet-training',
    name: 'Pet Training',
    priceLabel: 'From $75',
    duration: '50 min',
    icon: 'fa-solid fa-graduation-cap',
    toneClass: 'bg-[#FCE8DC] text-[#8C472D]',
    description:
      'Positive-reinforcement puppy foundations, loose-leash walking, recall confidence, and gentle socialization in small groups.',
    highlights: ['Reward-based certified trainers', 'Take-home practice guides'],
  },
  {
    id: 'pet-boarding',
    name: 'Pet Boarding',
    priceLabel: 'From $52 / night',
    duration: 'Overnight',
    icon: 'fa-solid fa-house-chimney-window',
    toneClass: 'bg-[#F6EDE2] text-[#755336]',
    description:
      'Cozy, quiet suites with orthopedic bedding, supervised garden playtime, custom meal schedules, and daily photo updates.',
    highlights: ['Daily text & photo updates', 'Dedicated quiet cat wing'],
  },
];

export const WHY_CHOOSE_US: FeaturePillar[] = [
  {
    id: 'quality',
    title: 'Quality Products',
    description:
      'Every recipe, toy, and supplement is screened for safe materials and honest, traceable ingredients.',
    icon: 'fa-solid fa-award',
    toneClass: 'bg-[#FCE8DC] text-[#8C472D]',
  },
  {
    id: 'delivery',
    title: 'Fast Delivery',
    description:
      'Same-day local drop-off on orders before 3 PM and free shipping when your basket reaches $60.',
    icon: 'fa-solid fa-truck-fast',
    toneClass: 'bg-[#E2F1EA] text-[#245746]',
  },
  {
    id: 'prices',
    title: 'Affordable Prices',
    description:
      'Fair everyday pricing on trusted essentials plus 10% bundle savings on food and grooming kits.',
    icon: 'fa-solid fa-tag',
    toneClass: 'bg-[#EDE7F6] text-[#544075]',
  },
  {
    id: 'support',
    title: '24/7 Support',
    description:
      'Friendly pet nutritionists and care specialists available around the clock for questions and order help.',
    icon: 'fa-solid fa-headset',
    toneClass: 'bg-[#F6EDE2] text-[#755336]',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Priya Nair',
    petInfo: 'Dog Mom · Mochi (Cavapoo)',
    rating: 5,
    quote:
      'The Oat & Chamomile Grooming Kit completely calmed Mochi’s dry skin, and delivery arrived on our doorstep the very same afternoon.',
    avatar: '/src/assets/images/avatar_reviewer_priya_1797938565268.jpg',
    avatarAlt: 'Smiling woman holding her small beige poodle mix dog',
    cardTint: 'bg-[#FFFFFF] border-[#EFD2C1]',
  },
  {
    id: 'rev-2',
    name: 'Marcus Boateng',
    petInfo: 'Cat Dad · Oliver (Ginger Tabby)',
    rating: 5,
    quote:
      'Oliver is the pickiest eater I have ever met, yet he finishes every bite of the Coastal Sardine Pate. Helpful advice and zero pushy upsells.',
    avatar: '/src/assets/images/avatar_reviewer_marcus_1797938566297.jpg',
    avatarAlt: 'Smiling man in a mint shirt holding a calm ginger tabby cat',
    cardTint: 'bg-[#FFFFFF] border-[#C5DFD3]',
  },
  {
    id: 'rev-3',
    name: 'Elena Morales',
    petInfo: 'Dog Mom · Clover (Cocker Spaniel)',
    rating: 5,
    quote:
      'We booked Puppy Training and grooming together at Pawfect. The studio feels peaceful and bright, and Clover genuinely trots right through the door.',
    avatar: '/src/assets/images/avatar_reviewer_elena_1797938567635.jpg',
    avatarAlt: 'Smiling woman in a lavender cardigan beside her golden spaniel dog',
    cardTint: 'bg-[#FFFFFF] border-[#D9CFE8]',
  },
];
