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
      <div className="bg-gradient-to-br from-primary/10 via-pink-100 to-purple-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-primary drop-shadow-lg animate-fadeIn">Popular Brands</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 flex items-center justify-center animate-pulse border border-white/20">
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
      <div className="bg-gradient-to-br from-primary/10 via-pink-100 to-purple-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-primary drop-shadow-lg animate-fadeIn">Popular Brands</h2>
          <div className="text-center text-gray-500 animate-fadeIn">
            {error || 'No brands available'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-primary/10 via-pink-100 to-purple-100 py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-primary drop-shadow-lg animate-fadeIn">Popular Brands</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {brands.map((brand) => (
            <Link 
              href={`/brands/${brand._id}`} 
              key={brand._id}
              className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 flex items-center justify-center border border-white/20 transition-transform duration-300 hover:scale-105 hover:shadow-2xl group animate-fadeIn"
            >
              {brand.image ? (
                <img 
                  src={brand.image} 
                  alt={brand.name} 
                  className="max-h-12 max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
                />
              ) : (
                <span className="text-xl font-bold text-gray-800">{brand.name}</span>
              )}
            </Link>
          ))}
        </div>
        <div className="text-center mt-10 animate-fadeIn">
          <Link 
            href="/brands" 
            className="inline-block bg-gradient-to-r from-pink-500 to-purple-600 hover:from-purple-600 hover:to-pink-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            View All Brands
          </Link>
        </div>
      </div>
    </div>
  );
}