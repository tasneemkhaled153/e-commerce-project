import axiosInstance from '../lib/axios';
import { OrderResponse, OrdersResponse, ShippingAddress } from '../types/order';

export const orderService = {
  // Create cash order
  createCashOrder: async (cartId: string, shippingAddress: ShippingAddress) => {
    const response = await axiosInstance.post<OrderResponse>(
      `/orders/${cartId}`,
      { shippingAddress }
    );
    return response.data;
  },

  // Create online payment (Stripe) order
  createOnlineOrder: async (cartId: string, shippingAddress: ShippingAddress) => {
    const response = await axiosInstance.post<{ session: { url: string } }>(
      `/orders/checkout-session/${cartId}`,
      { shippingAddress }
    );
    return response.data;
  },

  // Get all orders for logged user
  getUserOrders: async () => {
    const response = await axiosInstance.get<OrdersResponse>('/orders');
    return response.data;
  },

  // Get specific order by ID
  getOrderById: async (orderId: string) => {
    const response = await axiosInstance.get<OrderResponse>(`/orders/${orderId}`);
    return response.data;
  },
};