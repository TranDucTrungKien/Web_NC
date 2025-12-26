import { Product } from './product.model';

export interface OrderItem {
  product: Product | string;
  variant?: string;
  name?: string;
  quantity: number;
  price: number;
  image?: string;
}

export interface ShippingAddress {
  firstName?: string;
  lastName?: string;
  fullName?: string;
  email: string;
  phone: string;
  street?: string;
  address?: string;
  city: string;
  state?: string;
  district?: string;
  ward?: string;
  zipCode?: string;
  country?: string;
}

export interface Order {
  _id: string;
  orderNumber: string;
  user: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  billingAddress?: ShippingAddress;
  payment?: {
    method: 'credit_card' | 'paypal' | 'stripe' | 'cod';
    transactionId?: string;
    status: 'pending' | 'completed' | 'failed' | 'refunded';
    paidAt?: Date;
  };
  paymentMethod?: string;
  isPaid?: boolean;
  subtotal?: number;
  shippingCost?: number;
  shippingFee?: number;
  tax?: number;
  discount?: number;
  total?: number;
  totalAmount?: number;
  couponCode?: string;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  trackingNumber?: string;
  notes?: string;
  note?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateOrderRequest {
  shippingAddress: ShippingAddress;
  billingAddress?: ShippingAddress;
  paymentMethod: string;
  notes?: string;
  couponCode?: string;
}

export interface OrdersResponse {
  success: boolean;
  count: number;
  total: number;
  totalPages: number;
  currentPage: number;
  data: Order[];
}

export interface OrderResponse {
  success: boolean;
  data?: Order;
  order?: Order;
}
