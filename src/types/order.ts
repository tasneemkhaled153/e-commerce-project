import { CartItem } from './cart';
import { User } from './auth';

export interface ShippingAddress {
  details: string;
  phone: string;
  city: string;
}

export interface Order {
  _id: string;
  user: User;
  cartItems: CartItem[];
  totalOrderPrice: number;
  shippingAddress: ShippingAddress;
  paymentMethodType: 'cash' | 'card';
  isPaid: boolean;
  paidAt?: Date;
  isDelivered: boolean;
  deliveredAt?: Date;
  createdAt: string;
  updatedAt: string;
}

export interface OrderResponse {
  status: string;
  data: Order;
}

export interface OrdersResponse {
  status: string;
  results: number;
  data: Order[];
}