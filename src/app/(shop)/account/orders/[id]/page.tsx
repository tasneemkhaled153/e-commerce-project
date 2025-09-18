'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { orderService, authService } from '@/services';
import { Order } from '@/types/order';

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;
  
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await authService.getCurrentUser();
        if (!user) {
          router.push(`/login?returnUrl=${encodeURIComponent(`/account/orders/${orderId}`)}`);
          return false;
        }
        return true;
      } catch (err) {
        console.error('Error checking authentication:', err);
        setError('Failed to authenticate. Please try again later.');
        return false;
      }
    };

    const fetchOrder = async () => {
      setLoading(true);
      try {
        const response = await orderService.getOrderById(orderId);
        setOrder(response.data);
      } catch (err) {
        console.error('Error fetching order:', err);
        setError('Failed to load order details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    checkAuth().then(isAuthenticated => {
      if (isAuthenticated) {
        fetchOrder();
      }
    });
  }, [orderId, router]);

  const getStatusBadge = () => {
    if (!order) return null;
    
    if (order.isDelivered) {
      return (
        <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-green-100 text-green-800">
          Delivered
        </span>
      );
    } else if (order.isPaid) {
      return (
        <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
          Processing
        </span>
      );
    } else {
      return (
        <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
          Pending Payment
        </span>
      );
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error!</strong>
          <span className="block sm:inline"> {error}</span>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Order not found!</strong>
          <span className="block sm:inline"> The requested order could not be found.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/account/orders" className="text-primary hover:text-primary-dark">
          ← Back to Orders
        </Link>
      </div>
      
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Order #{order._id.substring(0, 8)}</h1>
        {getStatusBadge()}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Order Summary */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Order Items</h2>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Product
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Quantity
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {order.cartItems.map((item) => (
                    <tr key={item._id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 mr-4">
                            <img 
                              src={item.product.imageCover || '/images/placeholder.png'} 
                              alt={item.product.title} 
                              className="h-full w-full object-cover object-center"
                            />
                          </div>
                          <div>
                            <Link href={`/products/${item.product._id}`} className="text-sm font-medium text-gray-900 hover:text-primary">
                              {item.product.title}
                            </Link>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">${item.price.toFixed(2)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{item.count}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="text-sm font-medium text-gray-900">${(item.price * item.count).toFixed(2)}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Order Timeline</h2>
            
            <div className="relative">
              <div className="absolute left-4 top-0 h-full w-0.5 bg-gray-200"></div>
              
              <div className="relative flex items-start mb-6">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white z-10">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-md font-medium text-gray-900">Order Placed</h3>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString()}</p>
                </div>
              </div>
              
              {order.isPaid && (
                <div className="relative flex items-start mb-6">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-md font-medium text-gray-900">Payment Confirmed</h3>
                    <p className="text-sm text-gray-500">{order.paidAt ? new Date(order.paidAt).toLocaleString() : 'N/A'}</p>
                  </div>
                </div>
              )}
              
              {!order.isPaid && (
                <div className="relative flex items-start mb-6">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-300 text-white z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-md font-medium text-gray-500">Payment Pending</h3>
                    <p className="text-sm text-gray-500">Waiting for payment</p>
                    <Link 
                      href={`/payment/${order._id}`} 
                      className="mt-2 inline-block text-sm text-primary hover:text-primary-dark"
                    >
                      Complete Payment
                    </Link>
                  </div>
                </div>
              )}
              
              {order.isDelivered ? (
                <div className="relative flex items-start">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-md font-medium text-gray-900">Order Delivered</h3>
                    <p className="text-sm text-gray-500">{order.deliveredAt ? new Date(order.deliveredAt).toLocaleString() : 'N/A'}</p>
                  </div>
                </div>
              ) : (
                <div className="relative flex items-start">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-300 text-white z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-md font-medium text-gray-500">Order Processing</h3>
                    <p className="text-sm text-gray-500">{order.isPaid ? 'Your order is being prepared for shipping' : 'Waiting for payment'}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Order Info */}
        <div>
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
            
            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-900">${order.totalOrderPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Shipping</span>
                <span className="text-gray-900">Free</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-gray-200">
                <span className="text-lg font-medium text-gray-900">Total</span>
                <span className="text-lg font-medium text-gray-900">${order.totalOrderPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Shipping Information</h2>
            
            <div className="mb-4">
              <p className="text-gray-700">{order.shippingAddress.details}</p>
              <p className="text-gray-700">{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
              <p className="text-gray-700">{order.shippingAddress.country}</p>
              <p className="text-gray-700 mt-2">Phone: {order.shippingAddress.phone}</p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Payment Information</h2>
            
            <div className="mb-4">
              <p className="text-gray-700">
                <span className="font-medium">Method:</span> {order.paymentMethodType === 'card' ? 'Credit Card' : 'Cash on Delivery'}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Status:</span> {order.isPaid ? 'Paid' : 'Pending'}
              </p>
              {order.isPaid && (
                <p className="text-gray-700">
                  <span className="font-medium">Date:</span> {order.paidAt ? new Date(order.paidAt).toLocaleDateString() : 'N/A'}
                </p>
              )}
            </div>
            
            {!order.isPaid && (
              <Link 
                href={`/payment/${order._id}`} 
                className="w-full block text-center bg-primary text-white py-2 px-6 rounded-md hover:bg-primary-dark transition-colors"
              >
                Pay Now
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}