export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  imageUrl: string;
  rating: number;
  reviews: number;
  origin: string;
  weight: string;
  category: string;
  inStock: boolean;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isOnSale?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CategoryFilter {
  id: string;
  name: string;
}

export interface ReviewType {
  id: number;
  userName: string;
  rating: number;
  date: string;
  comment: string;
}