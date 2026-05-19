import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Menu = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, getCartCount, setIsCartOpen } = useCart();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data from backend API
    const timer = setTimeout(() => {
      // Generic mock data for any restaurant ID
      setRestaurant({
        id: id,
        name: id === '1' ? "Neon Noodle Bar" : `Restaurant ${id}`,
        banner: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop",
        items: [
          { 
            id: 1, 
            name: "Signature Burger", 
            description: "Double beef patty, melted cheddar, caramelized onions, and our secret house sauce on a toasted brioche bun.", 
            price: "$14.99", 
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop" 
          },
          { 
            id: 2, 
            name: "Truffle Parmesan Fries", 
            description: "Crispy shoestring fries tossed in white truffle oil, topped with aged parmesan and fresh parsley.", 
            price: "$7.50", 
            image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop" 
          },
          { 
            id: 3, 
            name: "Spicy Tuna Roll", 
            description: "Fresh yellowfin tuna, spicy mayo, cucumber, topped with sesame seeds and unagi sauce.", 
            price: "$12.00", 
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop" 
          },
          { 
            id: 4, 
            name: "Vegan Power Bowl", 
            description: "Quinoa, roasted sweet potatoes, avocado, crispy chickpeas, and a tahini lemon dressing.", 
            price: "$11.99", 
            image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop" 
          }
        ]
      });
      setLoading(false);
    }, 600); // 600ms artificial delay

    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center">
        <div className="w-16 h-16 border-4 border-slate-800 border-t-rose-500 rounded-full animate-spin mb-4"></div>
        <p className="text-slate-400 font-light tracking-widest uppercase">Loading Menu...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-rose-500/30 pb-20">
      {/* Navigation */}
      <nav className="fixed w-full bg-slate-950/80 backdrop-blur-lg border-b border-slate-800/50 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button 
                onClick={() => navigate(-1)} 
                className="mr-4 text-slate-400 hover:text-white transition-colors flex items-center"
              >
                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back
              </button>
            </div>
            <div>
              <span className="text-xl font-black tracking-tighter bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
                CraveBite.
              </span>
            </div>
            <div className="flex items-center">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-slate-400 hover:text-rose-500 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {getCartCount() > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-rose-500 rounded-full">
                    {getCartCount()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Header Banner */}
      <div className="relative pt-16 h-64 md:h-80 w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={restaurant.banner} 
            alt={restaurant.name} 
            className="w-full h-full object-cover opacity-40 mix-blend-luminosity grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
        </div>
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-8">
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-2">
            {restaurant.name}
          </h1>
          <div className="flex items-center text-slate-400 text-sm">
            <span className="bg-rose-500/10 text-rose-400 px-3 py-1 rounded-full border border-rose-500/20 mr-3">
              Open Now
            </span>
            <span>Delivery: 15-30 mins</span>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <h2 className="text-2xl font-bold text-white mb-8 border-b border-slate-800 pb-4">Menu Items</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {restaurant.items.map((item) => (
            <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-colors flex flex-col sm:flex-row group">
              <div className="w-full sm:w-48 h-48 sm:h-auto shrink-0 overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white pr-4">{item.name}</h3>
                  <span className="text-rose-400 font-bold">{item.price}</span>
                </div>
                <p className="text-slate-400 text-sm font-light mb-6 line-clamp-3">
                  {item.description}
                </p>
                <div className="mt-auto flex justify-end">
                  <button 
                    onClick={() => addToCart(item)}
                    className="bg-slate-950 hover:bg-gradient-to-r hover:from-rose-500 hover:to-orange-500 border border-slate-700 hover:border-transparent text-white px-6 py-2.5 rounded-xl font-bold shadow-sm transition-all flex items-center space-x-2 uppercase tracking-wider text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;
