import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const STEPS = ['Placed', 'Preparing', 'Delivering', 'Delivered'];

const OrderStatus = () => {
  const { id } = useParams();
  const [currentStep, setCurrentStep] = useState(0);
  const [eta, setEta] = useState(25);
  const [loading, setLoading] = useState(true);

  // Mock order details
  const orderDetails = {
    id: id || '101',
    restaurant: "Neon Noodle Bar",
    items: [
      { name: "Spicy Cyber Ramen", quantity: 2, price: "$29.98" },
      { name: "Neon Dumplings", quantity: 1, price: "$8.99" }
    ],
    total: "$38.97",
    address: "123 Cyber Street, Sector 4"
  };

  useEffect(() => {
    // Simulate initial load
    const loadTimer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(loadTimer);
  }, []);

  useEffect(() => {
    // Simulate real-time status progression (polling API simulation)
    if (!loading && currentStep < 3) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        setEta(prev => Math.max(0, prev - 8));
      }, 5000); // Progress every 5 seconds for demonstration purposes
      return () => clearTimeout(timer);
    }
  }, [currentStep, loading]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center">
        <div className="w-16 h-16 border-4 border-slate-800 border-t-rose-500 rounded-full animate-spin mb-4"></div>
        <p className="text-slate-400 font-light tracking-widest uppercase">Connecting to Tracker...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-rose-500/30 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <Link to="/customer-dashboard" className="text-slate-400 hover:text-white transition-colors flex items-center">
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Dashboard
          </Link>
          <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
            CraveBite.
          </span>
        </div>

        {/* Status Card */}
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 shadow-2xl mb-8 relative overflow-hidden">
          {currentStep === 3 && (
            <div className="absolute inset-0 bg-emerald-500/5 mix-blend-overlay"></div>
          )}
          
          <div className="text-center mb-10 relative z-10">
            <h1 className="text-3xl font-black text-white mb-2">
              {currentStep === 0 && "Order Received"}
              {currentStep === 1 && "Kitchen is Preparing"}
              {currentStep === 2 && "Out for Delivery"}
              {currentStep === 3 && "Order Delivered!"}
            </h1>
            <p className="text-slate-400">
              {currentStep < 3 ? `Estimated Arrival: ${eta} mins` : "Enjoy your meal!"}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="relative mb-12 z-10">
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-slate-800">
              <div 
                style={{ width: `${(currentStep / 3) * 100}%` }} 
                className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-rose-500 to-orange-500 transition-all duration-1000 ease-in-out"
              ></div>
            </div>
            <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
              {STEPS.map((step, index) => (
                <div 
                  key={step} 
                  className={`flex flex-col items-center w-1/4 ${index <= currentStep ? 'text-white' : ''} ${index === currentStep ? 'text-orange-400 animate-pulse' : ''}`}
                >
                  <div className={`w-4 h-4 rounded-full mb-2 ${index <= currentStep ? 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]' : 'bg-slate-800'} transition-colors duration-500`}></div>
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Order Summary */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl">
            <h2 className="text-lg font-bold text-white mb-4 border-b border-slate-800 pb-2">Order Details</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm text-slate-400">
                <span>Order Number</span>
                <span className="text-white font-medium">#{orderDetails.id}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-400">
                <span>Restaurant</span>
                <span className="text-white font-medium">{orderDetails.restaurant}</span>
              </div>
            </div>

            <div className="space-y-3 mb-6 border-b border-slate-800 pb-4">
              {orderDetails.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-slate-300"><span className="text-orange-500 mr-2">{item.quantity}x</span>{item.name}</span>
                  <span className="text-white font-medium">{item.price}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center text-lg">
              <span className="font-bold text-white">Total</span>
              <span className="font-black text-orange-400">{orderDetails.total}</span>
            </div>
          </div>

          {/* Delivery Details */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl">
            <h2 className="text-lg font-bold text-white mb-4 border-b border-slate-800 pb-2">Delivery Info</h2>
            
            <div className="mb-6">
              <h3 className="text-xs text-slate-500 uppercase tracking-wider mb-1">Delivering To</h3>
              <p className="text-slate-300 font-medium">{orderDetails.address}</p>
            </div>

            {currentStep >= 2 && currentStep < 3 && (
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-center mb-6 shadow-inner">
                <div className="w-12 h-12 bg-slate-800 rounded-full mr-4 flex items-center justify-center text-xl">
                  🛵
                </div>
                <div>
                  <p className="text-white font-bold text-sm">Your Driver</p>
                  <p className="text-slate-400 text-xs">Alex is on the way!</p>
                </div>
              </div>
            )}

            {currentStep < 3 ? (
              <div className="mt-auto">
                <p className="text-xs text-slate-500 mb-2">Need help with your order?</p>
                <button className="w-full bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl text-sm font-bold transition-colors">
                  Contact Support
                </button>
              </div>
            ) : (
              <div className="mt-auto">
                <button className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white py-3 rounded-xl text-sm font-bold shadow-lg hover:shadow-xl transition-all">
                  Rate Your Experience
                </button>
              </div>
            )}
            
          </div>
        </div>

      </div>
    </div>
  );
};

export default OrderStatus;
