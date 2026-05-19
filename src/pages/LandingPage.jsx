import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-rose-500/30">
      {/* Navbar */}
      <nav className="fixed w-full bg-slate-950/80 backdrop-blur-lg z-50 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <span className="text-3xl font-black tracking-tighter bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 bg-clip-text text-transparent">
                CraveBite.
              </span>
            </div>
            <div className="hidden md:flex space-x-10">
              <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium text-sm uppercase tracking-wider">Home</a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium text-sm uppercase tracking-wider">Menu</a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium text-sm uppercase tracking-wider">About</a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium text-sm uppercase tracking-wider">Contact</a>
            </div>
            <div className="flex items-center space-x-6">
              <Link to="/login" className="text-slate-300 hover:text-white font-medium transition-colors text-sm uppercase tracking-wider">
                Log In
              </Link>
              <Link to="/register" className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-rose-500 to-orange-500 rounded-full blur opacity-60 group-hover:opacity-100 transition duration-200"></div>
                <button className="relative bg-slate-950 px-6 py-2 rounded-full font-medium text-white transition-all transform hover:scale-105 border border-slate-800/50 uppercase tracking-wider text-sm">
                  Sign Up
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden flex items-center justify-center min-h-[90vh]">
        {/* Abstract Background Elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
        
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop" 
            alt="Delicious food background" 
            className="w-full h-full object-cover opacity-10 mix-blend-luminosity grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/80 to-slate-950"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 backdrop-blur-sm">
            <span className="text-sm font-semibold text-rose-400 tracking-wide uppercase">🚀 Redefining Food Delivery</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-tight">
            <span className="block text-white">Taste The</span>
            <span className="block bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 bg-clip-text text-transparent">
              Extraordinary.
            </span>
          </h1>
          <p className="mt-6 text-lg md:text-2xl text-slate-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Elevate your dining experience. Premium local restaurants delivered to your sanctuary at warp speed.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 w-full max-w-md sm:max-w-none">
            <button className="bg-gradient-to-r from-rose-500 to-orange-500 text-white px-8 py-4 rounded-full text-lg font-bold transition-all shadow-[0_0_30px_rgba(244,63,94,0.4)] hover:shadow-[0_0_40px_rgba(244,63,94,0.6)] transform hover:-translate-y-1 w-full sm:w-auto">
              Explore Menu
            </button>
            <Link to="/login" className="bg-slate-900/50 backdrop-blur-md text-white border border-slate-700 px-8 py-4 rounded-full text-lg font-bold transition-all hover:bg-slate-800 hover:border-slate-600 w-full sm:w-auto flex items-center justify-center">
              Login to Order
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-32 relative border-t border-slate-900 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Why CraveBite?</h2>
            <p className="mt-6 text-xl text-slate-400 max-w-2xl mx-auto font-light">Experience delivery engineered for perfection.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-10 rounded-[2rem] bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 hover:border-rose-500/50 transition-all duration-500 group relative overflow-hidden hover:shadow-[0_0_30px_rgba(244,63,94,0.1)]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-[40px] -mr-10 -mt-10 transition-transform duration-500 group-hover:scale-150"></div>
              <div className="w-16 h-16 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center mb-8 group-hover:border-rose-500/50 transition-colors duration-300 relative z-10">
                <svg className="w-8 h-8 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white relative z-10">Hyper-Fast Delivery</h3>
              <p className="text-slate-400 font-light leading-relaxed relative z-10">Hot, fresh, and at your door before you know it. Precision tracking included.</p>
            </div>

            {/* Feature 2 */}
            <div className="p-10 rounded-[2rem] bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 hover:border-orange-500/50 transition-all duration-500 group relative overflow-hidden hover:shadow-[0_0_30px_rgba(249,115,22,0.1)]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-[40px] -mr-10 -mt-10 transition-transform duration-500 group-hover:scale-150"></div>
              <div className="w-16 h-16 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center mb-8 group-hover:border-orange-500/50 transition-colors duration-300 relative z-10">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white relative z-10">Curated Selection</h3>
              <p className="text-slate-400 font-light leading-relaxed relative z-10">Only the finest, top-rated restaurants make it to our exclusive platform.</p>
            </div>

            {/* Feature 3 */}
            <div className="p-10 rounded-[2rem] bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 hover:border-amber-500/50 transition-all duration-500 group relative overflow-hidden hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-[40px] -mr-10 -mt-10 transition-transform duration-500 group-hover:scale-150"></div>
              <div className="w-16 h-16 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center mb-8 group-hover:border-amber-500/50 transition-colors duration-300 relative z-10">
                <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white relative z-10">Premium Quality</h3>
              <p className="text-slate-400 font-light leading-relaxed relative z-10">Thermal-sealed packaging ensures your food arrives tasting exactly as the chef intended.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black text-slate-400 py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <span className="text-3xl font-black tracking-tighter bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent mb-6 block">
                CraveBite.
              </span>
              <p className="text-slate-500 text-sm font-light leading-relaxed">
                Elevating the standard of food delivery. Experience culinary excellence without leaving your home.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 text-white tracking-wide">Platform</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-rose-400 transition-colors text-sm">Download App</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors text-sm">For Restaurants</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors text-sm">For Riders</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 text-white tracking-wide">Legal</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-rose-400 transition-colors text-sm">Terms of Service</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors text-sm">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors text-sm">Security</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 text-white tracking-wide">Connect</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center hover:bg-slate-800 hover:border-rose-500/50 hover:text-rose-400 transition-all">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center hover:bg-slate-800 hover:border-rose-500/50 hover:text-rose-400 transition-all">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.202 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center border-t border-slate-900 pt-8 text-slate-500 text-sm">
            <p>&copy; {new Date().getFullYear()} CraveBite. All rights reserved.</p>
            <div className="mt-4 md:mt-0 flex space-x-6">
              <span>Made with ❤️ in the Matrix</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
