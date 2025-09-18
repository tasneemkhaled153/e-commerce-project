'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { productService } from '@/services';
import { Product } from '@/types/product';

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productService.getAllProducts();
        // Limit to 8 products for featured section
        setProducts(response.data.slice(0, 8));
      } catch (err) {
        setError('An error occurred while fetching products');
        console.error('Error fetching products:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-primary drop-shadow-lg animate-fadeIn">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden animate-pulse border border-white/20">
              <div className="h-48 bg-gradient-to-br from-gray-200 via-gray-100 to-gray-300"></div>
              <div className="p-6">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-1/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error || products.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-primary drop-shadow-lg animate-fadeIn">Featured Products</h2>
        <div className="text-center text-gray-500 animate-fadeIn">
          {error || 'No products available'}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-primary drop-shadow-lg animate-fadeIn">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div key={product._id} className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden border border-white/20 transition-transform duration-300 hover:scale-105 hover:shadow-2xl group animate-fadeIn">
            <Link href={`/products/${product._id}`}>
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={product.imageCover || '/images/placeholder.png'} 
                  alt={product.title} 
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                {product.priceAfterDiscount && (
                  <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded shadow-lg animate-bounce">
                    Sale
                  </div>
                )}
              </div>
            </Link>
            <div className="p-6">
              <Link href={`/products/${product._id}`}>
                <h3 className="font-bold text-gray-900 mb-1 hover:text-primary truncate text-lg drop-shadow-sm">{product.title}</h3>
              </Link>
              {product.category && (
                <Link href={`/categories/${product.category._id}`} className="text-sm text-gray-500 hover:text-primary">
                  {product.category.name}
                </Link>
              )}
              <div className="mt-2 flex items-center justify-between">
                <div>
                  <span className="text-xl font-bold text-primary">${product.price}</span>
                  {product.priceAfterDiscount && (
                    <span className="text-sm text-gray-500 line-through ml-2">
                      ${product.priceAfterDiscount}
                    </span>
                  )}
                </div>
                <button 
                  className="p-2 rounded-full bg-white/80 hover:bg-primary hover:text-white transition-colors shadow-md"
                  aria-label="Add to cart"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" 
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-10 animate-fadeIn">
        <Link 
          href="/products" 
          className="inline-block bg-gradient-to-r from-primary to-pink-500 hover:from-pink-500 hover:to-primary text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
        >
          View All Products
        </Link>
      </div>
    </div>
  );
}