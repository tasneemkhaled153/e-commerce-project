import { Product } from './product';

export interface CartItem {
  _id: string;
  product: Product;
  price: number;
  count: number;
}

export interface Cart {
  _id: string;
  cartItems: CartItem[];
  totalCartPrice: number;
}

export interface CartResponse {
  status: string;
  numOfCartItems: number;
  data: Cart;
}