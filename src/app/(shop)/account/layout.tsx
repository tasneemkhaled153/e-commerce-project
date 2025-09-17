'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { authService } from '@/services';
import { User } from '@/types/auth';

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await authService.getCurrentUser();
        if (response.status === 'success' && response.data) {
          setUser(response.data);
        } else {
          // Redirect to login if not authenticated
          router.push('/login');
        }
      } catch (error) {
        console.error('Authentication check failed:', error);
        router.push('/login');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  if (isLoading) {
    return (
      <div className="container mx-auto py-8 flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="md:col-span-1">
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="mb-6">
              <h2 className="font-bold text-lg mb-2">My Account</h2>
              <p className="text-gray-600">{user?.name}</p>
              <p className="text-gray-600 text-sm">{user?.email}</p>
            </div>
            
            <nav className="space-y-1">
              <Link 
                href="/account" 
                className="block px-3 py-2 rounded-md hover:bg-gray-100"
              >
                Account Overview
              </Link>
              <Link 
                href="/account/orders" 
                className="block px-3 py-2 rounded-md hover:bg-gray-100"
              >
                My Orders
              </Link>
              <Link 
                href="/account/addresses" 
                className="block px-3 py-2 rounded-md hover:bg-gray-100"
              >
                Addresses
              </Link>
              <Link 
                href="/account/change-password" 
                className="block px-3 py-2 rounded-md hover:bg-gray-100"
              >
                Change Password
              </Link>
              <button 
                onClick={() => {
                  authService.logout();
                  router.push('/login');
                }}
                className="w-full text-left block px-3 py-2 rounded-md hover:bg-gray-100 text-red-600"
              >
                Logout
              </button>
            </nav>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="md:col-span-3">
          <div className="bg-white p-6 rounded-lg shadow">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}