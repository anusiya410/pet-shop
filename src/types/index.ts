export type CategoryId =
  | 'all'
  | 'dog-food'
  | 'cat-food'
  | 'toys'
  | 'accessories'
  | 'grooming'
  | 'healthcare';

export interface Category {
  id: Exclude<CategoryId, 'all'>;
  name: string;
  subtitle: string;
  icon: string;
  bgClass: string;
  borderClass: string;
  iconBgClass: string;
  iconColorClass: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryName: string;
  price: number;
  rating: number;
  reviewsCount: number;
  unit: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface PetService {
  id: string;
  name: string;
  priceLabel: string;
  duration: string;
  icon: string;
  toneClass: string;
  description: string;
  highlights: string[];
}

export interface FeaturePillar {
  id: string;
  title: string;
  description: string;
  icon: string;
  toneClass: string;
}

export interface Review {
  id: string;
  name: string;
  petInfo: string;
  rating: number;
  quote: string;
  avatar: string;
  avatarAlt: string;
  cardTint: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
