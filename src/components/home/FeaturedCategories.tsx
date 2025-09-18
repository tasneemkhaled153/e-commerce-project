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
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-primary drop-shadow-lg animate-fadeIn">Featured Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 aspect-square animate-pulse border border-white/20">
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
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-primary drop-shadow-lg animate-fadeIn">Featured Categories</h2>
        <div className="text-center text-gray-500 animate-fadeIn">
          {error || 'No categories available'}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-primary drop-shadow-lg animate-fadeIn">Featured Categories</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
        {categories.map((category) => (
          <Link 
            href={`/categories/${category._id}`} 
            key={category._id}
            className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 aspect-square border border-white/20 transition-transform duration-300 hover:scale-105 hover:shadow-2xl group animate-fadeIn"
          >
            <div className="h-full w-full flex flex-col items-center justify-center text-center">
              {category.image ? (
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-16 h-16 object-contain mb-4 transition-transform duration-300 group-hover:scale-110"
                />
              ) : (
                <div className="w-16 h-16 bg-gray-200 rounded-full mb-4 flex items-center justify-center">
                  <span className="text-2xl text-gray-400">{category.name.charAt(0)}</span>
                </div>
              )}
              <h3 className="font-bold text-gray-900 group-hover:text-primary drop-shadow-sm">{category.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}