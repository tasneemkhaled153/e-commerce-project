import axiosInstance from '../lib/axios';
import { CategoriesResponse, CategoryResponse } from '../types/category';

export const categoryService = {
  // Get all categories
  getAllCategories: async () => {
    const response = await axiosInstance.get<CategoriesResponse>('/categories');
    return response.data;
  },

  // Get category by ID
  getCategoryById: async (id: string) => {
    const response = await axiosInstance.get<CategoryResponse>(`/categories/${id}`);
    return response.data;
  },

  // Get subcategories for a specific category
  getSubcategoriesForCategory: async (categoryId: string) => {
    const response = await axiosInstance.get(`/categories/${categoryId}/subcategories`);
    return response.data;
  },
};