import axiosInstance from '../lib/axios';
import { BrandsResponse, BrandResponse } from '../types/brand';

export const brandService = {
  // Get all brands
  getAllBrands: async () => {
    const response = await axiosInstance.get<BrandsResponse>('/brands');
    return response.data;
  },

  // Get brand by ID
  getBrandById: async (id: string) => {
    const response = await axiosInstance.get<BrandResponse>(`/brands/${id}`);
    return response.data;
  },
};