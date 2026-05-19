import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Simulate API call to /api/orders
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // 10% chance to simulate API error for testing error handling
          if (Math.random() < 0.1) {
            reject(new Error("Network Error: Failed to reach the server. Please try again."));
          } else {
            resolve();
          }
        }, 1500);
      });

      // On Success: Clear cart and redirect to order tracker
      clearCart();
      navigate(`/order/${Math.floor(Math.random() * 10000)}`);
    } catch (err) {
      setError(err.message || 'Something went wrong processing your order.');
      setLoading(false);
    }
  };

  if (cartItems.length === 0 && !loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4">
        <svg className="w-20 h-20 text-slate-700 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <h1 className="text-3xl font-black mb-4 tracking-tight">Your Cart is Empty</h1>
        <p className="text-slate-400 mb-8 text-center max-w-md">Looks like you haven't added any delicious items to your cart yet. Let's fix that!</p>
        <Link 
          to="/customer-dashboard" 
          className="bg-gradient-to-r from-rose-500 to-orange-500 text-white px-8 py-3 rounded-xl font-bold uppercase tracking-wider text-sm shadow-lg hover:shadow-rose-500/25 transition-all"
        >
          Return to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-rose-500/30 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center mb-10 border-b border-slate-800 pb-6">
          <button onClick={() => navigate(-1)} className="mr-4 text-slate-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h1 className="text-3xl font-black text-white tracking-tight">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Checkout Form */}
          <div className="lg:col-span-7">
            
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-500 p-4 rounded-xl mb-8 flex items-center">
                <svg className="w-5 h-5 mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                {error}
              </div>
            )}

            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-8">
              
              {/* Contact Info */}
              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                  <span className="bg-rose-500/20 text-rose-500 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">1</span>
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">First Name</label>
                    <input required type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Last Name</label>
                    <input required type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500" placeholder="Doe" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
                    <input required type="email" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500" placeholder="john@example.com" />
                  </div>
                </div>
              </div>

              {/* Delivery Details */}
              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                  <span className="bg-rose-500/20 text-rose-500 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">2</span>
                  Delivery Address
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Street Address</label>
                    <input required type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500" placeholder="123 Cyber Street" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">City</label>
                      <input required type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500" placeholder="Neo Tokyo" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Zip Code</label>
                      <input required type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500" placeholder="90210" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                  <span className="bg-rose-500/20 text-rose-500 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">3</span>
                  Payment
                </h2>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-6 flex items-center">
                  <input type="radio" id="card" name="payment" className="w-4 h-4 text-rose-500 bg-slate-900 border-slate-700" defaultChecked />
                  <label htmlFor="card" className="ml-3 block text-sm font-medium text-white">Credit / Debit Card</label>
                </div>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Card Number</label>
                    <input required type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500 font-mono" placeholder="0000 0000 0000 0000" maxLength="19" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Expiry Date</label>
                      <input required type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500" placeholder="MM/YY" maxLength="5" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">CVC</label>
                      <input required type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500" placeholder="123" maxLength="4" />
                    </div>
                  </div>
                </div>
              </div>

            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl sticky top-24">
              <h2 className="text-xl font-bold text-white mb-6 pb-4 border-b border-slate-800">Order Summary</h2>
              
              <div className="space-y-4 mb-6 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex items-center">
                      <span className="text-orange-500 font-bold mr-3">{item.quantity}x</span>
                      <span className="text-slate-300 text-sm line-clamp-1">{item.name}</span>
                    </div>
                    <span className="text-white font-medium ml-4">{item.price}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-800 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Subtotal</span>
                  <span className="text-white">${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Delivery Fee</span>
                  <span className="text-white">$2.99</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Taxes</span>
                  <span className="text-white">${(getCartTotal() * 0.08).toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-800 mb-8">
                <span className="text-lg font-bold text-white">Total</span>
                <span className="text-2xl font-black text-orange-400">
                  ${(getCartTotal() + 2.99 + (getCartTotal() * 0.08)).toFixed(2)}
                </span>
              </div>

              <button 
                type="submit" 
                form="checkout-form"
                disabled={loading}
                className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white py-4 rounded-xl font-bold uppercase tracking-wider text-sm shadow-[0_0_20px_rgba(244,63,94,0.3)] hover:shadow-[0_0_30px_rgba(244,63,94,0.5)] transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Processing...
                  </>
                ) : (
                  'Place Order'
                )}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;
