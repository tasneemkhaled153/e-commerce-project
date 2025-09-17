import React from 'react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8">
        <div className="flex justify-center mb-8">
          <h1 className="text-3xl font-bold text-primary">E-Commerce Store</h1>
        </div>
        {children}
      </div>
    </div>
  );
}