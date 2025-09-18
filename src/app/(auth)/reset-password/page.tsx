'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AuthForm } from '@/components/auth/AuthForm';
import { authService } from '@/services';

function ResetPasswordForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const handleResetPassword = async (data: Record<string, string>) => {
    if (!token) {
      setError('Invalid or missing reset token. Please request a new password reset.');
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      const response = await authService.resetPassword({
        email: token, // The token is actually the email in this API
        newPassword: data.password,
      });
      
      if (response.status === 'success') {
        // Redirect to login page after successful password reset
        router.push('/login?reset=true');
      } else {
        setError(response.message || 'Failed to reset password. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
      console.error('Reset password error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const resetPasswordFields = [
    {
      name: 'password',
      label: 'New Password',
      type: 'password',
      placeholder: 'Enter your new password',
      required: true,
    },
    {
      name: 'confirmPassword',
      label: 'Confirm New Password',
      type: 'password',
      placeholder: 'Confirm your new password',
      required: true,
    },
  ];

  // Show error if no token is provided
  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
          <div className="p-4 text-sm text-red-700 bg-red-100 rounded-lg" role="alert">
            Invalid or missing reset token. Please request a new password reset.
          </div>
          <div className="mt-4 text-center">
            <Link href="/forgot-password" className="text-primary hover:underline font-medium">
              Request a new password reset
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        {error && (
          <div className="mb-4 p-4 text-sm text-red-700 bg-red-100 rounded-lg" role="alert">
            {error}
          </div>
        )}
        
        <AuthForm
          title="Reset your password"
          fields={resetPasswordFields}
          submitText="Reset password"
          isLoading={isLoading}
          onSubmit={handleResetPassword}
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

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    }>
      <ResetPasswordForm />
    </Suspense>
  );
}