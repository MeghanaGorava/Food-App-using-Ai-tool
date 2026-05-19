import React from 'react';
import { useNavigate } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';

const mockRestaurants = [
  {
    id: 1,
    name: "Neon Noodle Bar",
    category: "Asian Fusion",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=2000&auto=format&fit=crop",
    rating: 4.8,
    deliveryTime: "20-30",
    deliveryFee: "$2.99"
  },
  {
    id: 2,
    name: "Midnight Burger",
    category: "American",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2000&auto=format&fit=crop",
    rating: 4.9,
    deliveryTime: "15-25",
    deliveryFee: "$1.99"
  },
  {
    id: 3,
    name: "Cyber Sushi",
    category: "Japanese",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2000&auto=format&fit=crop",
    rating: 4.7,
    deliveryTime: "30-45",
    deliveryFee: "$4.99"
  },
  {
    id: 4,
    name: "Taco Galaxy",
    category: "Mexican",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=2000&auto=format&fit=crop",
    rating: 4.5,
    deliveryTime: "20-35",
    deliveryFee: "$0.99"
  },
  {
    id: 5,
    name: "Quantum Pizza",
    category: "Italian",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2000&auto=format&fit=crop",
    rating: 4.6,
    deliveryTime: "25-40",
    deliveryFee: "$3.50"
  },
  {
    id: 6,
    name: "Lotus Vegan",
    category: "Healthy",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2000&auto=format&fit=crop",
    rating: 4.9,
    deliveryTime: "15-30",
    deliveryFee: "Free"
  }
];

const CustomerDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-rose-500/30">
      {/* Top Navigation */}
      <nav className="bg-slate-900/80 backdrop-blur-lg border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
                CraveBite.
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-slate-400 text-sm hidden sm:block">Customer Portal</span>
              <button 
                onClick={handleLogout}
                className="text-sm font-medium text-slate-300 hover:text-rose-500 transition-colors border border-slate-700 hover:border-rose-500 px-4 py-2 rounded-lg bg-slate-950 shadow-inner"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Browse Local Flavors
            </h1>
            <p className="mt-2 text-slate-400 font-light">
              What are you craving today?
            </p>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 mb-10 flex flex-col sm:flex-row gap-4 shadow-lg backdrop-blur-sm">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input 
              type="text" 
              placeholder="Search for restaurants, cuisines, or dishes..." 
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-12 pr-4 py-3 text-slate-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-colors"
            />
          </div>
          <button className="bg-gradient-to-r from-rose-500 to-orange-500 text-white px-8 py-3 rounded-xl font-bold shadow-[0_0_15px_rgba(244,63,94,0.3)] hover:shadow-[0_0_25px_rgba(244,63,94,0.5)] transform hover:-translate-y-0.5 transition-all uppercase tracking-wider text-sm">
            Search
          </button>
        </div>

        {/* Restaurants Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
