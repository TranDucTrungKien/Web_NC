export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  icon?: string;
  parent?: string;
  isActive: boolean;
  order: number;
  createdAt?: Date;
}

export interface CategoriesResponse {
  success: boolean;
  count: number;
  data: Category[];
}
