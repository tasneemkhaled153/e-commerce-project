'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { authService } from '@/services';
import { User } from '@/types/auth';

export default function AccountPage() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await authService.getCurrentUser();
        if (response.status === 'success' && response.data) {
          setUser(response.data);
        }
      } catch (error) {
        console.error('Failed to fetch user data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Account Overview</h1>
      
      {user ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-semibold mb-2">Personal Information</h2>
              <div className="bg-gray-50 p-4 rounded-md">
                <p><span className="font-medium">Name:</span> {user.name}</p>
                <p><span className="font-medium">Email:</span> {user.email}</p>
                <p><span className="font-medium">Phone:</span> {user.phone || 'Not provided'}</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-lg font-semibold mb-2">Account Status</h2>
              <div className="bg-gray-50 p-4 rounded-md">
                <p>
                  <span className="font-medium">Status:</span>{' '}
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Active
                  </span>
                </p>
                <p><span className="font-medium">Member since:</span> {new Date(user.createdAt || Date.now()).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-lg font-semibold mb-2">Account Actions</h2>
            <div className="bg-gray-50 p-4 rounded-md flex flex-wrap gap-4">
              <a 
                href="/account/change-password" 
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary/90"
              >
                Change Password
              </a>
              <Link 
                href="/account/orders" 
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-secondary hover:bg-secondary/90"
              >
                View Orders
              </Link>
              <a 
                href="/account/addresses" 
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50"
              >
                Manage Addresses
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 text-sm text-red-700 bg-red-100 rounded-lg">
          Failed to load user information. Please try refreshing the page.
        </div>
      )}
    </div>
  );
}