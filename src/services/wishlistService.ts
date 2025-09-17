import axiosInstance from '../lib/axios';
import { WishlistResponse } from '../types/wishlist';

export const wishlistService = {
  // Get logged user wishlist
  getWishlist: async () => {
    const response = await axiosInstance.get<WishlistResponse>('/wishlist');
    return response.data;
  },

  // Add product to wishlist
  addToWishlist: async (productId: string) => {
    const response = await axiosInstance.post<{ status: string; message: string }>('/wishlist', { productId });
    return response.data;
  },

  // Remove product from wishlist
  removeFromWishlist: async (productId: string) => {
    const response = await axiosInstance.delete<{ status: string; message: string }>(`/wishlist/${productId}`);
    return response.data;
  },
};