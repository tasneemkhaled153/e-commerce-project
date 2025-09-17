'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { categoryService } from '@/services';
import { Category } from '@/types/product';

export default function FeaturedCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoryService.getAllCategories();
        // Limit to 6 categories for featured section
        setCategories(response.data.slice(0, 6));
      } catch (err) {
        setError('An error occurred while fetching categories');
        console.error('Error fetching categories:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Featured Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="bg-gray-100 rounded-lg p-4 aspect-square animate-pulse">
              <div className="h-full w-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error || categories.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Featured Categories</h2>
        <div className="text-center text-gray-500">
          {error || 'No categories available'}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Featured Categories</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => (
          <Link 
            href={`/categories/${category._id}`} 
            key={category._id}
            className="bg-white rounded-lg shadow-md p-4 transition-transform hover:scale-105 hover:shadow-lg"
          >
            <div className="h-full w-full flex flex-col items-center justify-center text-center">
              {category.image ? (
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-16 h-16 object-contain mb-4"
                />
              ) : (
                <div className="w-16 h-16 bg-gray-200 rounded-full mb-4 flex items-center justify-center">
                  <span className="text-2xl text-gray-400">{category.name.charAt(0)}</span>
                </div>
              )}
              <h3 className="font-medium text-gray-900">{category.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}