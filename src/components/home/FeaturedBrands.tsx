'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { brandService } from '@/services';
import { Brand } from '@/types/brand';

export default function FeaturedBrands() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await brandService.getAllBrands();
        // Limit to 6 brands for featured section
        setBrands(response.data.slice(0, 6));
      } catch (err) {
        setError('An error occurred while fetching brands');
        console.error('Error fetching brands:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBrands();
  }, []);

  if (isLoading) {
    return (
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Popular Brands</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-lg p-6 flex items-center justify-center animate-pulse">
                <div className="h-12 bg-gray-200 rounded w-full"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error || brands.length === 0) {
    return (
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Popular Brands</h2>
          <div className="text-center text-gray-500">
            {error || 'No brands available'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Popular Brands</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {brands.map((brand) => (
            <Link 
              href={`/brands/${brand._id}`} 
              key={brand._id}
              className="bg-white rounded-lg shadow-md p-6 flex items-center justify-center transition-transform hover:scale-105 hover:shadow-lg"
            >
              {brand.image ? (
                <img 
                  src={brand.image} 
                  alt={brand.name} 
                  className="max-h-12 max-w-full object-contain"
                />
              ) : (
                <span className="text-xl font-bold text-gray-800">{brand.name}</span>
              )}
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link 
            href="/brands" 
            className="inline-block bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 px-6 py-3 rounded-md font-medium transition-colors"
          >
            View All Brands
          </Link>
        </div>
      </div>
    </div>
  );
}