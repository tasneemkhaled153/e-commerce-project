'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { brandService } from '@/services';
import { Brand } from '@/types/brand';

export default function BrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBrands = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await brandService.getAllBrands();
        setBrands(response.data);
      } catch (err) {
        setError('Failed to fetch brands. Please try again later.');
        console.error('Error fetching brands:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error!</strong>
          <span className="block sm:inline"> {error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">All Brands</h1>
      
      {brands.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-xl font-medium text-gray-900 mb-2">No brands found</h3>
          <p className="text-gray-500">Check back later for new brands.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {brands.map(brand => (
            <Link 
              key={brand._id} 
              href={`/brands/${brand._id}`}
              className="group"
            >
              <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform group-hover:shadow-lg p-6 flex flex-col items-center justify-center">
                <div className="h-32 w-32 overflow-hidden relative mb-4">
                  <img 
                    src={brand.image || '/images/brand-placeholder.png'} 
                    alt={brand.name} 
                    className="w-full h-full object-contain transition-transform group-hover:scale-105"
                  />
                </div>
                <h3 className="font-medium text-gray-900 text-center group-hover:text-primary">{brand.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}