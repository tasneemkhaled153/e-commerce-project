'use client';

import { useState } from 'react';
import { AuthForm } from '@/components/auth/AuthForm';
import { authService } from '@/services';

export default function ChangePasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChangePassword = async (data: Record<string, string>) => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);
    
    try {
      const response = await authService.changePassword({
        currentPassword: data.currentPassword,
        password: data.newPassword,
        rePassword: data.confirmPassword,
      });
      
      if (response.status === 'success') {
        setSuccess('Your password has been changed successfully.');
        // Clear form data
      } else {
        setError(response.message || 'Failed to change password. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
      console.error('Change password error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const changePasswordFields = [
    {
      name: 'currentPassword',
      label: 'Current Password',
      type: 'password',
      placeholder: 'Enter your current password',
      required: true,
    },
    {
      name: 'newPassword',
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

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Change Password</h1>
      
      <div className="max-w-md">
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
          title="Change Your Password"
          fields={changePasswordFields}
          submitText="Update Password"
          isLoading={isLoading}
          onSubmit={handleChangePassword}
        />
      </div>
    </div>
  );
}