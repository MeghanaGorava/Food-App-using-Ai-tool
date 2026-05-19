import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'Customer'
  });
  
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (!formData.role) newErrors.role = 'Role is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      console.log('Registration successful:', formData);
      navigate('/login');
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans relative overflow-hidden selection:bg-rose-500/30">
      {/* Bold background elements */}
      <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-bl from-rose-600/10 via-orange-500/5 to-transparent blur-[100px] z-0 pointer-events-none"></div>
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="text-center">
          <Link to="/" className="text-4xl font-black tracking-tighter bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 bg-clip-text text-transparent inline-block">
            CraveBite.
          </Link>
          <h2 className="mt-8 text-3xl font-black text-white tracking-tight">
            Initiate Access
          </h2>
          <p className="mt-3 text-slate-400 font-light">
            Enter the portal to extraordinary dining.
          </p>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md relative">
          {/* Card glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-rose-500 to-orange-500 rounded-2xl blur opacity-20"></div>
          
          <div className="relative bg-slate-900 py-10 px-4 shadow-2xl sm:rounded-2xl sm:px-10 border border-slate-800">
            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-slate-300 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`appearance-none block w-full px-4 py-3 bg-slate-950 border ${
                      errors.fullName ? 'border-red-500/50 focus:ring-red-500 focus:border-red-500' : 'border-slate-800 focus:ring-rose-500 focus:border-rose-500'
                    } rounded-xl shadow-inner text-white placeholder-slate-600 focus:outline-none transition-colors duration-200`}
                    placeholder="John Doe"
                  />
                  {errors.fullName && (
                    <p className="mt-2 text-xs text-red-400">{errors.fullName}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`appearance-none block w-full px-4 py-3 bg-slate-950 border ${
                      errors.email ? 'border-red-500/50 focus:ring-red-500 focus:border-red-500' : 'border-slate-800 focus:ring-rose-500 focus:border-rose-500'
                    } rounded-xl shadow-inner text-white placeholder-slate-600 focus:outline-none transition-colors duration-200`}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="mt-2 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`appearance-none block w-full px-4 py-3 bg-slate-950 border ${
                      errors.password ? 'border-red-500/50 focus:ring-red-500 focus:border-red-500' : 'border-slate-800 focus:ring-rose-500 focus:border-rose-500'
                    } rounded-xl shadow-inner text-white placeholder-slate-600 focus:outline-none transition-colors duration-200`}
                    placeholder="••••••••"
                  />
                  {errors.password && (
                    <p className="mt-2 text-xs text-red-400">{errors.password}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="role" className="block text-sm font-medium text-slate-300 mb-2">
                  Account Type
                </label>
                <div className="relative">
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 bg-slate-950 border border-slate-800 text-white rounded-xl shadow-inner focus:outline-none focus:ring-rose-500 focus:border-rose-500 appearance-none cursor-pointer transition-colors duration-200"
                  >
                    <option value="Customer">Customer (Order Food)</option>
                    <option value="Restaurant">Restaurant (Sell Food)</option>
                  </select>
                  {/* Custom select arrow */}
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                  {errors.role && (
                    <p className="mt-2 text-xs text-red-400">{errors.role}</p>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-[0_0_20px_rgba(244,63,94,0.3)] hover:shadow-[0_0_30px_rgba(244,63,94,0.5)] text-sm font-bold text-white bg-gradient-to-r from-rose-500 to-orange-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-rose-500 transition-all transform hover:-translate-y-0.5 uppercase tracking-wider"
                >
                  Create Account
                </button>
              </div>
            </form>

            <div className="mt-8 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-800" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-slate-900 text-slate-500 font-light">
                  Already have an account?
                </span>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link to="/login" className="font-medium text-rose-500 hover:text-rose-400 transition-colors uppercase tracking-wider text-sm">
                Sign in to your account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
