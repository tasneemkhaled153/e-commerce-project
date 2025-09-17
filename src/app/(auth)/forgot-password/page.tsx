'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AuthForm } from '@/components/auth/AuthForm';
import { authService } from '@/services';

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleForgotPassword = async (data: Record<string, string>) => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);
    
    try {
      const response = await authService.forgotPassword({ email: data.email });
      
      if (response.status === 'success') {
        setSuccess('Password reset instructions have been sent to your email.');
      } else {
        setError(response.message || 'Failed to send reset instructions. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
      console.error('Forgot password error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const forgotPasswordFields = [
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      placeholder: 'Enter your email',
      required: true,
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        {error && (
          <div className="mb-4 p-4 text-sm text-red-700 bg-red-100 rounded-lg" role="alert">
            {error}
          </div>
        )}
        
        {success && (
          <div className="mb-4 p-4 text-sm text-green-700 bg-green-100 rounded-lg" role="alert">
            {success}
          </div>
        )}
        
        <AuthForm
          title="Reset your password"
          fields={forgotPasswordFields}
          submitText="Send reset instructions"
          isLoading={isLoading}
          onSubmit={handleForgotPassword}
          footer={
            <div className="mt-4">
              Remember your password?{' '}
              <Link href="/login" className="text-primary hover:underline font-medium">
                Back to login
              </Link>
            </div>
          }
        />
      </div>
    </div>
  );
}