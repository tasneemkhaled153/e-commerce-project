'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { brandService, productService } from '@/services';
import { Brand } from '@/types/brand';
import { Product } from '@/types/product';
import ProductCard from '@/components/products/ProductCard';

export default function BrandDetailPage() {
  const params = useParams();
  const brandId = params.id as string;
  
  const [brand, setBrand] = useState<Brand | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchBrandDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch brand details
        const brandResponse = await brandService.getBrandById(brandId);
        setBrand(brandResponse.data);
        
        // Fetch products from this brand
        const productsData = await productService.getProductsByBrand(brandId, currentPage, 12);
        setProducts(productsData.data);
        setTotalPages(productsData.metadata.numberOfPages);
      } catch (err) {
        setError('Failed to fetch brand details. Please try again later.');
        console.error('Error fetching brand details:', err);
      } finally {
        setLoading(false);
      }
    };

    if (brandId) {
      fetchBrandDetails();
    }
  }, [brandId, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (error || !brand) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error!</strong>
          <span className="block sm:inline"> {error || 'Brand not found'}</span>
        </div>
        <div className="mt-8">
          <Link href="/brands" className="text-primary hover:underline">
            &larr; Back to Brands
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="flex mb-8 text-sm">
        <Link href="/" className="text-gray-500 hover:text-primary">
          Home
        </Link>
        <span className="mx-2 text-gray-500">/</span>
        <Link href="/brands" className="text-gray-500 hover:text-primary">
          Brands
        </Link>
        <span className="mx-2 text-gray-500">/</span>
        <span className="text-gray-900">{brand.name}</span>
      </nav>

      {/* Brand Header */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8 p-6 flex flex-col md:flex-row items-center">
        <div className="w-40 h-40 overflow-hidden relative mb-4 md:mb-0 md:mr-6">
          <img 
            src={brand.image || '/images/brand-placeholder.png'} 
            alt={brand.name} 
            className="w-full h-full object-contain"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{brand.name}</h1>
        </div>
      </div>

      {/* Products Grid */}
      <h2 className="text-2xl font-bold mb-6">Products by {brand.name}</h2>
      
      {products.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-xl font-medium text-gray-900 mb-2">No products found for this brand</h3>
          <p className="text-gray-500">Check back later for new products.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
      
      {/* Pagination */}
      {products.length > 0 && totalPages > 1 && (
        <div className="flex justify-center mt-12">
          <nav className="inline-flex rounded-md shadow">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            {[...Array(totalPages)].map((_, i) => {
              const page = i + 1;
              // Show current page, first page, last page, and one page before and after current page
              if (
                page === 1 ||
                page === totalPages ||
                page === currentPage ||
                page === currentPage - 1 ||
                page === currentPage + 1
              ) {
                return (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-3 py-2 border border-gray-300 text-sm font-medium ${
                      currentPage === page
                        ? 'bg-primary text-white'
                        : 'bg-white text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                );
              }
              
              // Show ellipsis for skipped pages
              if (
                (page === 2 && currentPage > 3) ||
                (page === totalPages - 1 && currentPage < totalPages - 2)
              ) {
                return (
                  <span
                    key={page}
                    className="px-3 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-500"
                  >
                    ...
                  </span>
                );
              }
              
              return null;
            })}
            
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </nav>
        </div>
      )}
    </div>
  );
}