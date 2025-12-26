import { Product } from './product.model';

export interface CartItem {
  _id: string;
  product: Product;
  quantity: number;
  price: number;
}

export interface Cart {
  _id: string;
  user: string;
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CartResponse {
  success: boolean;
  data?: Cart;
  items?: CartItem[];
}

export interface AddToCartRequest {
  productId: string;
  quantity: number;
}
