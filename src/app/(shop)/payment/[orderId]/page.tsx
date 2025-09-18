'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { orderService } from '@/services';
import { Order } from '@/types/order';

export default function PaymentPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.orderId as string;
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<Order | null>(null);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  
  useEffect(() => {
    const fetchOrder = async () => {
      setLoading(true);
      try {
        const response = await orderService.getOrderById(orderId);
        setOrder(response.data);
        
        // If order is already paid, redirect to order details
        if (response.data.isPaid) {
          router.push(`/account/orders/${orderId}`);
        }
      } catch (err) {
        console.error('Error fetching order:', err);
        setError('Failed to load order details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    if (orderId) {
      fetchOrder();
    }
  }, [orderId, router]);
  
  const handlePayment = async () => {
    setPaymentProcessing(true);
    setError(null);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, this would update the order payment status
      // For demo purposes, we'll just show success
      setPaymentSuccess(true);
      
      // Redirect to order details after a delay
      setTimeout(() => {
        router.push(`/account/orders/${orderId}`);
      }, 3000);
    } catch (err) {
      console.error('Error processing payment:', err);
      setError('Payment processing failed. Please try again later.');
    } finally {
      setPaymentProcessing(false);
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
  
  if (paymentSuccess) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-8" role="alert">
          <strong className="font-bold">Success!</strong>
          <span className="block sm:inline"> Your payment has been processed successfully.</span>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-16 w-16 mx-auto text-green-500 mb-4" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
            />
          </svg>
          <h2 className="text-2xl font-medium text-gray-900 mb-4">Thank you for your payment!</h2>
          <p className="text-gray-500 mb-6">Your order has been confirmed and will be processed shortly.</p>
          <p className="text-gray-500 mb-6">You will be redirected to your order details page shortly...</p>
          <Link 
            href={`/account/orders/${orderId}`} 
            className="inline-block bg-primary text-white py-2 px-6 rounded-md hover:bg-primary-dark transition-colors"
          >
            View Order Details
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Complete Your Payment</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Payment Form */}
        <div className="md:w-2/3">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Payment Details</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Card Information</label>
              <div className="border border-gray-300 rounded-md p-4">
                <div className="mb-4">
                  <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                  <input
                    type="text"
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cardExpiry" className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                    <input
                      type="text"
                      id="cardExpiry"
                      placeholder="MM/YY"
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="cardCVC" className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                    <input
                      type="text"
                      id="cardCVC"
                      placeholder="123"
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Billing Address</label>
              <div className="border border-gray-300 rounded-md p-4">
                <p className="text-gray-700">{order.shippingAddress.details}</p>
                <p className="text-gray-700">{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                <p className="text-gray-700">{order.shippingAddress.country}</p>
              </div>
            </div>
            
            {error && (
              <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                <span className="block sm:inline">{error}</span>
              </div>
            )}
            
            <div className="mt-6">
              <button 
                onClick={handlePayment}
                disabled={paymentProcessing}
                className="w-full bg-primary text-white py-3 px-6 rounded-md hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {paymentProcessing ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing Payment...
                  </>
                ) : (
                  `Pay $${order.totalOrderPrice.toFixed(2)}`
                )}
              </button>
            </div>
            
            <div className="mt-4 text-center text-sm text-gray-500">
              <p>This is a demo payment page. No actual payment will be processed.</p>
            </div>
          </div>
        </div>
        
        {/* Order Summary */}
        <div className="md:w-1/3">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
            
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-1">Order ID: {order._id}</p>
              <p className="text-sm text-gray-600">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            
            <div className="max-h-64 overflow-y-auto mb-4">
              {order.cartItems.map((item) => (
                <div key={item._id} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                  <div className="flex items-center">
                    <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 mr-4">
                      <img 
                        src={item.product.imageCover || '/images/placeholder.png'} 
                        alt={item.product.title} 
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 truncate max-w-[150px]">{item.product.title}</p>
                      <p className="text-xs text-gray-500">Qty: {item.count}</p>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-900">${(item.price * item.count).toFixed(2)}</p>
                </div>
              ))}
            </div>
            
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
        </div>
      </div>
    </div>
  );
}