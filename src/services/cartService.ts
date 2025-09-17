import axiosInstance from '../lib/axios';
import { CartResponse } from '../types/cart';

export const cartService = {
  // Get logged user cart
  getCart: async () => {
    const response = await axiosInstance.get<CartResponse>('/cart');
    return response.data;
  },

  // Add product to cart
  addToCart: async (productId: string) => {
    const response = await axiosInstance.post<CartResponse>('/cart', { productId });
    return response.data;
  },

  // Update product quantity in cart
  updateCartItemQuantity: async (productId: string, count: number) => {
    const response = await axiosInstance.put<CartResponse>(`/cart/${productId}`, { count });
    return response.data;
  },

  // Remove specific product from cart
  removeCartItem: async (productId: string) => {
    const response = await axiosInstance.delete<CartResponse>(`/cart/${productId}`);
    return response.data;
  },

  // Clear cart
  clearCart: async () => {
    const response = await axiosInstance.delete<{ message: string }>('/cart');
    return response.data;
  },
};