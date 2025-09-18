'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import { authService, orderService } from '@/services';
import { User } from '@/types/auth';

interface ShippingInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

interface PaymentInfo {
  paymentMethod: 'card' | 'cash';
  cardNumber?: string;
  cardExpiry?: string;
  cardCVC?: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, loading: cartLoading, error: cartError, clearCart } = useCart();
  
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Review
  
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: ''
  });
  
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    paymentMethod: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: ''
  });

  useEffect(() => {
    const checkAuth = async () => {
      setLoading(true);
      try {
        const userResponse = await authService.getCurrentUser();
        if (!userResponse || userResponse.status !== 'success' || !userResponse.data) {
          // Redirect to login if not authenticated
          router.push(`/login?returnUrl=${encodeURIComponent('/checkout')}`);
          return;
        }
        setCurrentUser(userResponse.data);
        
        // Pre-fill shipping info with user data
        setShippingInfo(prev => ({
          ...prev,
          name: userResponse.data.name || '',
          email: userResponse.data.email || '',
          phone: userResponse.data.phone || ''
        }));
      } catch (err) {
        console.error('Error checking authentication:', err);
        setError('Failed to authenticate. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePaymentMethodChange = (method: 'card' | 'cash') => {
    setPaymentInfo(prev => ({
      ...prev,
      paymentMethod: method
    }));
  };

  const handlePaymentDetailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPaymentInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateShippingInfo = () => {
    if (!shippingInfo.name || !shippingInfo.email || !shippingInfo.phone || 
        !shippingInfo.address || !shippingInfo.city || !shippingInfo.postalCode || 
        !shippingInfo.country) {
      setError('Please fill in all shipping information fields.');
      return false;
    }
    return true;
  };

  const validatePaymentInfo = () => {
    if (paymentInfo.paymentMethod === 'card') {
      if (!paymentInfo.cardNumber || !paymentInfo.cardExpiry || !paymentInfo.cardCVC) {
        setError('Please fill in all card details.');
        return false;
      }
      // Basic validation for card number (16 digits)
      if (!/^\d{16}$/.test(paymentInfo.cardNumber.replace(/\s/g, ''))) {
        setError('Please enter a valid 16-digit card number.');
        return false;
      }
      // Basic validation for expiry (MM/YY)
      if (!/^\d{2}\/\d{2}$/.test(paymentInfo.cardExpiry)) {
        setError('Please enter a valid expiry date (MM/YY).');
        return false;
      }
      // Basic validation for CVC (3-4 digits)
      if (!/^\d{3,4}$/.test(paymentInfo.cardCVC)) {
        setError('Please enter a valid CVC code (3-4 digits).');
        return false;
      }
    }
    return true;
  };

  const handleNextStep = () => {
    setError(null);
    
    if (step === 1) {
      if (validateShippingInfo()) {
        setStep(2);
      }
    } else if (step === 2) {
      if (validatePaymentInfo()) {
        setStep(3);
      }
    }
  };

  const handlePreviousStep = () => {
    setError(null);
    setStep(prev => prev - 1);
  };

  const handleSubmitOrder = async () => {
    setError(null);
    setIsSubmitting(true);
    
    try {
      // Create order object
      const orderData = {
        shippingAddress: {
          details: shippingInfo.address,
          phone: shippingInfo.phone,
          city: shippingInfo.city,
          postalCode: shippingInfo.postalCode,
          country: shippingInfo.country
        },
        paymentMethod: paymentInfo.paymentMethod
      };
      
      // Submit order
      let response;
      if (paymentInfo.paymentMethod === 'card') {
        response = await orderService.createOnlineOrder(cart[0]._id, {
          details: shippingInfo.address,
          phone: shippingInfo.phone,
          city: shippingInfo.city
        });
        // Redirect to payment URL
        window.location.href = response.session.url;
        return;
      } else {
        response = await orderService.createCashOrder(cart[0]._id, {
          details: shippingInfo.address,
          phone: shippingInfo.phone,
          city: shippingInfo.city
        });
      }
      
      // Handle successful order
      setOrderSuccess(true);
      setOrderId(response.data._id);
      
      // Clear cart
      await clearCart();
      
      // Redirect to order confirmation after a delay
      setTimeout(() => {
        router.push(`/account/orders/${response.data._id}`);
      }, 3000);
    } catch (err) {
      console.error('Error submitting order:', err);
      setError('Failed to submit order. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || cartLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (cartError) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error!</strong>
          <span className="block sm:inline"> {cartError}</span>
        </div>
      </div>
    );
  }

  if (cart.length === 0 && !orderSuccess) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h2 className="text-2xl font-medium text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">You need to add items to your cart before checking out.</p>
          <Link 
            href="/products" 
            className="inline-block bg-primary text-white py-2 px-6 rounded-md hover:bg-primary-dark transition-colors"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  if (orderSuccess) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-8" role="alert">
          <strong className="font-bold">Success!</strong>
          <span className="block sm:inline"> Your order has been placed successfully.</span>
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
          <h2 className="text-2xl font-medium text-gray-900 mb-4">Thank you for your order!</h2>
          <p className="text-gray-500 mb-2">Your order number is: <span className="font-medium">{orderId}</span></p>
          <p className="text-gray-500 mb-6">We&apos;ve sent a confirmation email to {shippingInfo.email}</p>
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
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      
      {/* Checkout Steps */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>
            1
          </div>
          <div className={`w-16 h-1 ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`}></div>
          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>
            2
          </div>
          <div className={`w-16 h-1 ${step >= 3 ? 'bg-primary' : 'bg-gray-200'}`}></div>
          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 3 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>
            3
          </div>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Checkout Form */}
        <div className="md:w-2/3">
          <div className="bg-white rounded-lg shadow-md p-6">
            {/* Step 1: Shipping Information */}
            {step === 1 && (
              <div>
                <h2 className="text-lg font-medium text-gray-900 mb-4">Shipping Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={shippingInfo.name}
                      onChange={handleShippingChange}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={shippingInfo.email}
                      onChange={handleShippingChange}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={shippingInfo.phone}
                      onChange={handleShippingChange}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={shippingInfo.address}
                      onChange={handleShippingChange}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={shippingInfo.city}
                      onChange={handleShippingChange}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                    <input
                      type="text"
                      id="postalCode"
                      name="postalCode"
                      value={shippingInfo.postalCode}
                      onChange={handleShippingChange}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                    <input
                      type="text"
                      id="country"
                      name="country"
                      value={shippingInfo.country}
                      onChange={handleShippingChange}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>
              </div>
            )}
            
            {/* Step 2: Payment Information */}
            {step === 2 && (
              <div>
                <h2 className="text-lg font-medium text-gray-900 mb-4">Payment Information</h2>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                  <div className="flex space-x-4">
                    <div 
                      className={`border rounded-md p-4 flex items-center cursor-pointer ${paymentInfo.paymentMethod === 'card' ? 'border-primary bg-primary bg-opacity-5' : 'border-gray-300'}`}
                      onClick={() => handlePaymentMethodChange('card')}
                    >
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        checked={paymentInfo.paymentMethod === 'card'} 
                        onChange={() => handlePaymentMethodChange('card')} 
                        className="mr-2"
                      />
                      <span>Credit/Debit Card</span>
                    </div>
                    
                    <div 
                      className={`border rounded-md p-4 flex items-center cursor-pointer ${paymentInfo.paymentMethod === 'cash' ? 'border-primary bg-primary bg-opacity-5' : 'border-gray-300'}`}
                      onClick={() => handlePaymentMethodChange('cash')}
                    >
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        checked={paymentInfo.paymentMethod === 'cash'} 
                        onChange={() => handlePaymentMethodChange('cash')} 
                        className="mr-2"
                      />
                      <span>Cash on Delivery</span>
                    </div>
                  </div>
                </div>
                
                {paymentInfo.paymentMethod === 'card' && (
                  <div className="mt-6">
                    <div className="mb-4">
                      <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                      <input
                        type="text"
                        id="cardNumber"
                        name="cardNumber"
                        value={paymentInfo.cardNumber}
                        onChange={handlePaymentDetailChange}
                        placeholder="1234 5678 9012 3456"
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="cardExpiry" className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                        <input
                          type="text"
                          id="cardExpiry"
                          name="cardExpiry"
                          value={paymentInfo.cardExpiry}
                          onChange={handlePaymentDetailChange}
                          placeholder="MM/YY"
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="cardCVC" className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                        <input
                          type="text"
                          id="cardCVC"
                          name="cardCVC"
                          value={paymentInfo.cardCVC}
                          onChange={handlePaymentDetailChange}
                          placeholder="123"
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}
                
                {paymentInfo.paymentMethod === 'cash' && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-md">
                    <p className="text-gray-700">You will pay for your order when it is delivered to your address.</p>
                  </div>
                )}
              </div>
            )}
            
            {/* Step 3: Review Order */}
            {step === 3 && (
              <div>
                <h2 className="text-lg font-medium text-gray-900 mb-4">Review Your Order</h2>
                
                <div className="mb-6">
                  <h3 className="text-md font-medium text-gray-900 mb-2">Shipping Information</h3>
                  <div className="bg-gray-50 p-4 rounded-md">
                    <p><span className="font-medium">Name:</span> {shippingInfo.name}</p>
                    <p><span className="font-medium">Email:</span> {shippingInfo.email}</p>
                    <p><span className="font-medium">Phone:</span> {shippingInfo.phone}</p>
                    <p><span className="font-medium">Address:</span> {shippingInfo.address}, {shippingInfo.city}, {shippingInfo.postalCode}, {shippingInfo.country}</p>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h3 className="text-md font-medium text-gray-900 mb-2">Payment Method</h3>
                  <div className="bg-gray-50 p-4 rounded-md">
                    {paymentInfo.paymentMethod === 'card' ? (
                      <p>Credit/Debit Card ending in {paymentInfo.cardNumber?.slice(-4)}</p>
                    ) : (
                      <p>Cash on Delivery</p>
                    )}
                  </div>
                </div>
                
                <div className="mb-6">
                  <h3 className="text-md font-medium text-gray-900 mb-2">Order Items</h3>
                  <div className="bg-gray-50 p-4 rounded-md">
                    {cart.map(item => (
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
                            <p className="text-sm font-medium text-gray-900">{item.product.title}</p>
                            <p className="text-sm text-gray-500">Qty: {item.count}</p>
                          </div>
                        </div>
                        <p className="text-sm font-medium text-gray-900">${(item.price * item.count).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {/* Error Message */}
            {error && (
              <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                <span className="block sm:inline">{error}</span>
              </div>
            )}
            
            {/* Navigation Buttons */}
            <div className="mt-8 flex justify-between">
              {step > 1 ? (
                <button 
                  onClick={handlePreviousStep}
                  className="bg-gray-200 text-gray-800 py-2 px-6 rounded-md hover:bg-gray-300 transition-colors"
                >
                  Back
                </button>
              ) : (
                <Link 
                  href="/cart" 
                  className="text-gray-600 hover:text-gray-900"
                >
                  Return to Cart
                </Link>
              )}
              
              {step < 3 ? (
                <button 
                  onClick={handleNextStep}
                  className="bg-primary text-white py-2 px-6 rounded-md hover:bg-primary-dark transition-colors"
                >
                  Continue
                </button>
              ) : (
                <button 
                  onClick={handleSubmitOrder}
                  disabled={isSubmitting}
                  className="bg-primary text-white py-2 px-6 rounded-md hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    'Place Order'
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
        
        {/* Order Summary */}
        <div className="md:w-1/3">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
            
            <div className="max-h-64 overflow-y-auto mb-4">
              {cart.map(item => (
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
                <span className="text-gray-900">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Shipping</span>
                <span className="text-gray-900">Free</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Tax</span>
                <span className="text-gray-900">${(cartTotal * 0.05).toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-gray-200">
                <span className="text-lg font-medium text-gray-900">Total</span>
                <span className="text-lg font-medium text-gray-900">${(cartTotal + (cartTotal * 0.05)).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}