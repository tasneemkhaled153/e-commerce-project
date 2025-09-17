import axiosInstance from '../lib/axios';
import { ProductsResponse, ProductResponse } from '../types/product';

export const productService = {
  // Get all products with pagination
  getAllProducts: async (page: number = 1, limit: number = 10) => {
    const response = await axiosInstance.get<ProductsResponse>(`/products?page=${page}&limit=${limit}`);
    return response.data;
  },

  // Get product by ID
  getProductById: async (id: string) => {
    const response = await axiosInstance.get<ProductResponse>(`/products/${id}`);
    return response.data;
  },

  // Search products
  searchProducts: async (keyword: string, page: number = 1, limit: number = 10) => {
    const response = await axiosInstance.get<ProductsResponse>(`/products?keyword=${keyword}&page=${page}&limit=${limit}`);
    return response.data;
  },

  // Get products by category
  getProductsByCategory: async (categoryId: string, page: number = 1, limit: number = 10) => {
    const response = await axiosInstance.get<ProductsResponse>(`/products?category=${categoryId}&page=${page}&limit=${limit}`);
    return response.data;
  },

  // Get products by brand
  getProductsByBrand: async (brandId: string, page: number = 1, limit: number = 10) => {
    const response = await axiosInstance.get<ProductsResponse>(`/products?brand=${brandId}&page=${page}&limit=${limit}`);
    return response.data;
  },
};