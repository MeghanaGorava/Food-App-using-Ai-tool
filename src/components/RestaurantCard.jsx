import React from 'react';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden hover:border-rose-500/50 hover:shadow-[0_0_30px_rgba(244,63,94,0.15)] transition-all duration-300 group flex flex-col h-full">
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-slate-950/80 backdrop-blur-md border border-slate-800 text-slate-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
            {restaurant.category}
          </span>
        </div>
        <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md border border-slate-800 px-2 py-1 rounded-lg flex items-center space-x-1 shadow-lg">
          <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-white font-bold text-sm">{restaurant.rating}</span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-rose-400 transition-colors">{restaurant.name}</h3>
        
        <div className="flex items-center text-slate-400 text-sm mb-6 mt-auto">
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-1.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {restaurant.deliveryTime} mins
          </div>
          <span className="mx-3 text-slate-700">•</span>
          <span className="text-slate-400">Delivery: {restaurant.deliveryFee}</span>
        </div>
        
        <Link to={`/menu/${restaurant.id}`} className="block w-full bg-slate-950 border border-slate-700 text-slate-200 py-3 rounded-xl font-bold uppercase tracking-wider text-sm hover:border-rose-500 hover:text-white transition-colors shadow-inner text-center">
          View Menu
        </Link>
      </div>
    </div>
  );
};

export default RestaurantCard;
