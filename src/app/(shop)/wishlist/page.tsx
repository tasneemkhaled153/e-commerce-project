'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';
import { authService } from '@/services';
import { useRouter } from 'next/navigation';

export default function WishlistPage() {
  const router = useRouter();
  const { wishlist, wishlistCount, loading, error, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [isMovingToCart, setIsMovingToCart] = useState<Record<string, boolean>>({});
  const [isRemoving, setIsRemoving] = useState<Record<string, boolean>>({});

  const handleMoveToCart = async (productId: string) => {
    setIsMovingToCart(prev => ({ ...prev, [productId]: true }));
    try {
      // Check if user is logged in
      const user = await authService.getCurrentUser();
      if (!user) {
        router.push(`/login?returnUrl=${encodeURIComponent('/wishlist')}`);
        return;
      }
      
      await addToCart(productId);
      await removeFromWishlist(productId);
    } catch (err) {
      console.error('Error moving item to cart:', err);
    } finally {
      setIsMovingToCart(prev => ({ ...prev, [productId]: false }));
    }
  };

  const handleRemoveFromWishlist = async (productId: string) => {
    setIsRemoving(prev => ({ ...prev, [productId]: true }));
    try {
      await removeFromWishlist(productId);
    } catch (err) {
      console.error('Error removing from wishlist:', err);
    } finally {
      setIsRemoving(prev => ({ ...prev, [productId]: false }));
    }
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

  if (wishlistCount === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 mx-auto text-gray-400 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
          <h2 className="text-2xl font-medium text-gray-900 mb-4">Your wishlist is empty</h2>
          <p className="text-gray-500 mb-6">Save items you like to your wishlist and they&apos;ll appear here.</p>
          <Link
            href="/products"
            className="inline-block bg-primary text-white py-2 px-6 rounded-md hover:bg-primary-dark transition-colors"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Wishlist ({wishlistCount})</h1>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock Status
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {wishlist.map((item) => (
                <tr key={item._id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 mr-4">
                        <img
                          src={item.product.imageCover || '/images/placeholder.png'}
                          alt={item.product.title}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                      <div>
                        <Link href={`/products/${item.product._id}`} className="text-sm font-medium text-gray-900 hover:text-primary">
                          {item.product.title}
                        </Link>
                        {item.product.category && (
                          <p className="text-xs text-gray-500">
                            Category: 
                            <Link href={`/categories/${item.product.category._id}`} className="hover:text-primary">
                              {item.product.category.name}
                            </Link>
                          </p>
                        )}
                        {item.product.brand && (
                          <p className="text-xs text-gray-500">
                            Brand: 
                            <Link href={`/brands/${item.product.brand._id}`} className="hover:text-primary">
                              {item.product.brand.name}
                            </Link>
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {item.product.priceAfterDiscount ? (
                      <div>
                        <span className="text-sm font-medium text-gray-900">${item.product.priceAfterDiscount.toFixed(2)}</span>
                        <span className="text-xs text-gray-500 line-through ml-2">${item.product.price.toFixed(2)}</span>
                      </div>
                    ) : (
                      <span className="text-sm font-medium text-gray-900">${item.product.price.toFixed(2)}</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {item.product.quantity > 0 ? (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        In Stock
                      </span>
                    ) : (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                        Out of Stock
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => handleMoveToCart(item.product._id)}
                        disabled={isMovingToCart[item.product._id] || item.product.quantity <= 0}
                        className="text-white bg-primary py-1 px-3 rounded-md hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                      >
                        {isMovingToCart[item.product._id] ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Moving...
                          </>
                        ) : (
                          'Add to Cart'
                        )}
                      </button>
                      <button
                        onClick={() => handleRemoveFromWishlist(item.product._id)}
                        disabled={isRemoving[item.product._id]}
                        className="text-gray-700 bg-gray-200 py-1 px-3 rounded-md hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                      >
                        {isRemoving[item.product._id] ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-gray-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Removing...
                          </>
                        ) : (
                          'Remove'
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="mt-8 flex justify-between">
        <Link
          href="/products"
          className="text-primary hover:text-primary-dark transition-colors"
        >
          ← Continue Shopping
        </Link>
        
        <button
          onClick={() => wishlist.forEach(item => handleMoveToCart(item.product._id))}
          className="bg-primary text-white py-2 px-6 rounded-md hover:bg-primary-dark transition-colors"
        >
          Add All to Cart
        </button>
      </div>
    </div>
  );
}