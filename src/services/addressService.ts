import axiosInstance from '../lib/axios';
import { AddressesResponse, AddressResponse } from '../types/address';

export const addressService = {
  // Get all addresses for logged user
  getUserAddresses: async () => {
    const response = await axiosInstance.get<AddressesResponse>('/addresses');
    return response.data;
  },

  // Add address to logged user
  addAddress: async (address: { name: string; details: string; phone: string; city: string }) => {
    const response = await axiosInstance.post<AddressResponse>('/addresses', address);
    return response.data;
  },

  // Remove address from logged user
  removeAddress: async (addressId: string) => {
    const response = await axiosInstance.delete<{ message: string; status: string }>(`/addresses/${addressId}`);
    return response.data;
  },
};