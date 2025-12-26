import { Category } from './category.model';

export interface Product {
  _id: string;
  id?: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  price: number;
  salePrice?: number;
  category: Category;
  images: ProductImage[];
  stock: number;
  sku: string;
  specifications?: ProductSpecifications;
  tags?: string[];
  isFeatured?: boolean;
  isOnSale?: boolean;
  isHot?: boolean;
  ratings?: ProductRatings;
  reviews?: ProductReview[];
  status: 'active' | 'inactive' | 'out-of-stock';
  discountPercentage?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProductImage {
  url: string;
  alt?: string;
  isPrimary?: boolean;
}

export interface ProductSpecifications {
  height?: string;
  width?: string;
  age?: string;
  potSize?: string;
  careLevel?: 'Easy' | 'Moderate' | 'Advanced';
  lightRequirement?: string;
  wateringFrequency?: string;
}

export interface ProductRatings {
  average: number;
  count: number;
}

export interface ProductReview {
  _id?: string;
  user: {
    _id: string;
    firstName: string;
    lastName: string;
  };
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface ProductsResponse {
  success: boolean;
  count?: number;
  total?: number;
  totalPages?: number;
  currentPage?: number;
  data?: Product[];
  products?: Product[];
}

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  search?: string;
  page?: number;
  limit?: number;
}
