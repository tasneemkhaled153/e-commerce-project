import axiosInstance from '../lib/axios';
import { LoginCredentials, RegisterData, ForgotPasswordData, VerifyCodeData, ResetPasswordData } from '../types/auth';

export const authService = {
  // Register a new user
  register: async (userData: RegisterData) => {
    const response = await axiosInstance.post('/auth/signup', userData);
    return response.data;
  },

  // Login user
  login: async (credentials: LoginCredentials) => {
    const response = await axiosInstance.post('/auth/signin', credentials);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  // Forgot password
  forgotPassword: async (data: ForgotPasswordData) => {
    const response = await axiosInstance.post('/auth/forgotPasswords', data);
    return response.data;
  },

  // Verify reset code
  verifyResetCode: async (data: VerifyCodeData) => {
    const response = await axiosInstance.post('/auth/verifyResetCode', data);
    return response.data;
  },

  // Reset password
  resetPassword: async (data: ResetPasswordData) => {
    const response = await axiosInstance.put('/auth/resetPassword', data);
    return response.data;
  },

  // Change password (requires authentication)
  changePassword: async (data: { currentPassword: string; password: string; rePassword: string }) => {
    const response = await axiosInstance.put('/users/changeMyPassword', data);
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Get current user
  getCurrentUser: async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return { status: 'error', data: null };
      }
      
      const response = await axiosInstance.get('/users/getMe');
      return { status: 'success', data: response.data.data };
    } catch (error) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return { status: 'error', data: null };
    }
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};