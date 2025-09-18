'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { wishlistService } from '@/services';
import { Product } from '@/types/product';
import { toast } from 'react-hot-toast';

interface WishlistItem {
  _id: string;
  product: Product;
}

interface WishlistContextType {
  wishlist: WishlistItem[];
  wishlistCount: number;
  loading: boolean;
  error: string | null;
  addToWishlist: (productId: string) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  refreshWishlist: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const refreshWishlist = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await wishlistService.getWishlist();
      setWishlist(response.data.map(product => ({ _id: product._id, product })));
    } catch (err) {
      console.error('Error fetching wishlist:', err);
      setError('Failed to load wishlist. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshWishlist();
  }, []);

  const addToWishlist = async (productId: string) => {
    try {
      await wishlistService.addToWishlist(productId);
      await refreshWishlist();
      toast.success('Product added to wishlist');
    } catch (err) {
      console.error('Error adding to wishlist:', err);
      toast.error('Failed to add product to wishlist');
    }
  };

  const removeFromWishlist = async (productId: string) => {
    try {
      await wishlistService.removeFromWishlist(productId);
      await refreshWishlist();
      toast.success('Product removed from wishlist');
    } catch (err) {
      console.error('Error removing from wishlist:', err);
      toast.error('Failed to remove product from wishlist');
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(item => item.product._id === productId);
  };

  const wishlistCount = wishlist.length;

  const value = {
    wishlist,
    wishlistCount,
    loading,
    error,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    refreshWishlist
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}