import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const RestaurantDashboard = () => {
  const navigate = useNavigate();

  // Simulated State for CRUD Operations
  const [menuItems, setMenuItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({ name: '', price: '', category: 'Mains' });
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const [orders, setOrders] = useState([
    { id: 101, customerName: "Alice Smith", items: "1x Signature Burger, 1x Truffle Fries", total: 22.49, status: "Pending", time: "2 mins ago" },
    { id: 102, customerName: "Bob Jones", items: "2x Spicy Tuna Roll", total: 24.00, status: "Pending", time: "5 mins ago" },
    { id: 103, customerName: "Charlie Brown", items: "1x Vegan Power Bowl", total: 11.99, status: "Accepted", time: "15 mins ago" }
  ]);

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      // Simulating PUT request: await fetch(`/api/restaurant/orders/${orderId}`, { method: 'PUT', body: JSON.stringify({ status: newStatus }) })
      setTimeout(() => {
        setOrders(prev => prev.map(order => 
          order.id === orderId ? { ...order, status: newStatus } : order
        ));
      }, 300);
    } catch (error) {
      console.error("Error updating order:", error);
    }
  };

  // Simulate Fetching Data from Backend API
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setIsLoading(true);
    try {
      // In a real app: const response = await fetch('/api/menu-items');
      // Simulating network delay and mock database
      setTimeout(() => {
        setMenuItems([
          { id: 1, name: "Signature Burger", price: 14.99, category: "Mains" },
          { id: 2, name: "Truffle Fries", price: 7.50, category: "Sides" },
          { id: 3, name: "Neon Lemonade", price: 4.99, category: "Beverages" }
        ]);
        setIsLoading(false);
      }, 600);
    } catch (error) {
      console.error("Failed to fetch items:", error);
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isEditing) {
        // Simulating PUT request: await fetch(`/api/menu-items/${editId}`, { method: 'PUT', ... })
        setTimeout(() => {
          setMenuItems(prev => prev.map(item => 
            item.id === editId ? { ...item, ...formData, price: parseFloat(formData.price) } : item
          ));
          resetForm();
          setIsLoading(false);
        }, 500);
      } else {
        // Simulating POST request: await fetch('/api/menu-items', { method: 'POST', ... })
        setTimeout(() => {
          const newItem = {
            id: Date.now(),
            ...formData,
            price: parseFloat(formData.price)
          };
          setMenuItems(prev => [...prev, newItem]);
          resetForm();
          setIsLoading(false);
        }, 500);
      }
    } catch (error) {
      console.error("Error saving item:", error);
      setIsLoading(false);
    }
  };

  const handleEdit = (item) => {
    setIsEditing(true);
    setEditId(item.id);
    setFormData({
      name: item.name,
      price: item.price.toString(),
      category: item.category
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    setIsLoading(true);
    
    try {
      // Simulating DELETE request: await fetch(`/api/menu-items/${id}`, { method: 'DELETE' })
      setTimeout(() => {
        setMenuItems(prev => prev.filter(item => item.id !== id));
        setIsLoading(false);
      }, 500);
    } catch (error) {
      console.error("Error deleting item:", error);
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', price: '', category: 'Mains' });
    setIsEditing(false);
    setEditId(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-orange-500/30">
      {/* Top Navigation */}
      <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                CraveBite.
              </span>
              <span className="ml-4 px-3 py-1 bg-slate-800 text-xs font-semibold rounded-full text-slate-300 border border-slate-700 hidden sm:block">
                Restaurant Management Portal
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleLogout}
                className="text-sm font-medium text-slate-300 hover:text-orange-500 transition-colors border border-slate-700 hover:border-orange-500 px-4 py-2 rounded-lg bg-slate-950 shadow-inner"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Navigation */}
        <div className="w-full lg:w-64 shrink-0">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-4 sticky top-24 shadow-2xl">
            <ul className="space-y-2">
              <li>
                <a href="#" className="flex items-center px-4 py-3 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors">
                  Overview
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center px-4 py-3 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors">
                  Orders
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center px-4 py-3 bg-gradient-to-r from-orange-500/10 to-transparent border-l-2 border-orange-500 text-orange-400 font-medium rounded-r-lg">
                  Menu Items
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center px-4 py-3 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors">
                  Settings
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="flex-1 min-w-0">
          <div className="mb-10 border-b border-slate-800 pb-6 flex justify-between items-end">
            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Menu Management
              </h1>
              <p className="mt-2 text-slate-400 font-light">
                Add, edit, or remove items from your live menu.
              </p>
            </div>
          </div>

          {/* Form Section */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 mb-8 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-6">
              {isEditing ? 'Edit Menu Item' : 'Add New Item'}
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1 w-full">
                <label className="block text-sm font-medium text-slate-400 mb-2">Item Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                  placeholder="e.g. Spicy Ramen"
                />
              </div>
              <div className="w-full md:w-32">
                <label className="block text-sm font-medium text-slate-400 mb-2">Price ($)</label>
                <input 
                  type="number" 
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  min="0"
                  step="0.01"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                  placeholder="0.00"
                />
              </div>
              <div className="w-full md:w-48">
                <label className="block text-sm font-medium text-slate-400 mb-2">Category</label>
                <select 
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors appearance-none"
                >
                  <option value="Starters">Starters</option>
                  <option value="Mains">Mains</option>
                  <option value="Sides">Sides</option>
                  <option value="Desserts">Desserts</option>
                  <option value="Beverages">Beverages</option>
                </select>
              </div>
              <div className="w-full md:w-auto flex gap-2">
                <button 
                  type="submit"
                  disabled={isLoading}
                  className={`flex-1 md:flex-none px-8 py-3 rounded-xl font-bold uppercase tracking-wider text-sm transition-all shadow-lg ${
                    isEditing 
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-900 shadow-[0_0_15px_rgba(245,158,11,0.3)]' 
                    : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)] hover:shadow-[0_0_25px_rgba(249,115,22,0.5)] transform hover:-translate-y-0.5'
                  }`}
                >
                  {isLoading ? 'Saving...' : (isEditing ? 'Update' : 'Add Item')}
                </button>
                {isEditing && (
                  <button 
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-3 rounded-xl font-bold uppercase tracking-wider text-sm bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Table Section */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-950 border-b border-slate-800">
                    <th className="px-6 py-4 text-sm font-bold text-slate-400 uppercase tracking-wider">Item Name</th>
                    <th className="px-6 py-4 text-sm font-bold text-slate-400 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 text-sm font-bold text-slate-400 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-4 text-sm font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {isLoading && menuItems.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                        <div className="w-8 h-8 border-2 border-slate-800 border-t-orange-500 rounded-full animate-spin mx-auto mb-3"></div>
                        Loading menu items...
                      </td>
                    </tr>
                  ) : menuItems.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                        No items found. Add your first menu item above.
                      </td>
                    </tr>
                  ) : (
                    menuItems.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-800/50 transition-colors group">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="font-bold text-white group-hover:text-orange-400 transition-colors">{item.name}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="bg-slate-950 border border-slate-700 text-slate-300 px-3 py-1 rounded-full text-xs uppercase tracking-wider">
                            {item.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-300">
                          ${item.price.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button 
                            onClick={() => handleEdit(item)}
                            className="text-amber-500 hover:text-amber-400 mr-4 transition-colors p-2 hover:bg-amber-500/10 rounded-lg"
                          >
                            Edit
                          </button>
                          <button 
                            onClick={() => handleDelete(item.id)}
                            className="text-red-500 hover:text-red-400 transition-colors p-2 hover:bg-red-500/10 rounded-lg"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Incoming & Active Orders Section */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">
            
            {/* Pending Orders */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-2xl flex flex-col min-h-[400px]">
              <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
                <h2 className="text-xl font-bold text-white flex items-center">
                  Incoming Orders 
                  <span className="ml-3 bg-rose-500 text-white text-xs font-black px-2.5 py-0.5 rounded-full shadow-[0_0_10px_rgba(244,63,94,0.5)]">
                    {orders.filter(o => o.status === 'Pending').length}
                  </span>
                </h2>
              </div>
              
              <div className="space-y-4 overflow-y-auto pr-2 flex-1">
                {orders.filter(o => o.status === 'Pending').length === 0 ? (
                  <div className="text-slate-500 text-center py-12 flex flex-col items-center">
                    <svg className="w-12 h-12 mb-3 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    No new orders at the moment.
                  </div>
                ) : (
                  orders.filter(o => o.status === 'Pending').map((order) => (
                    <div key={order.id} className="bg-slate-950 p-5 rounded-xl border border-slate-800 hover:border-orange-500/50 transition-colors shadow-lg relative overflow-hidden group">
                      <div className="absolute top-0 left-0 w-1 h-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]"></div>
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-white font-bold text-lg">Order #{order.id}</h3>
                          <p className="text-sm text-slate-400">{order.customerName}</p>
                        </div>
                        <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-2 py-1 rounded">{order.time}</span>
                      </div>
                      <div className="mb-5 bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                        <p className="text-sm text-slate-300 font-light">{order.items}</p>
                        <p className="text-white font-bold mt-2 border-t border-slate-800 pt-2">Total: <span className="text-orange-400">${order.total.toFixed(2)}</span></p>
                      </div>
                      <div className="flex gap-3">
                        <button 
                          onClick={() => handleUpdateOrderStatus(order.id, 'Accepted')}
                          className="flex-1 bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 hover:bg-emerald-500 hover:text-white py-2.5 rounded-lg text-sm font-bold transition-all shadow-sm"
                        >
                          Accept
                        </button>
                        <button 
                          onClick={() => handleUpdateOrderStatus(order.id, 'Rejected')}
                          className="flex-1 bg-red-500/10 text-red-500 border border-red-500/30 hover:bg-red-500 hover:text-white py-2.5 rounded-lg text-sm font-bold transition-all shadow-sm"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Active Orders */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-2xl flex flex-col min-h-[400px]">
              <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
                <h2 className="text-xl font-bold text-white">Active Preparation</h2>
              </div>
              <div className="space-y-4 overflow-y-auto pr-2 flex-1">
                {orders.filter(o => o.status === 'Accepted').length === 0 ? (
                  <div className="text-slate-500 text-center py-12 flex flex-col items-center">
                    <svg className="w-12 h-12 mb-3 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    No active orders being prepared.
                  </div>
                ) : (
                  orders.filter(o => o.status === 'Accepted').map((order) => (
                    <div key={order.id} className="bg-slate-950 p-5 rounded-xl border border-slate-800 shadow-lg relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-white font-bold text-lg">Order #{order.id}</h3>
                          <p className="text-sm text-slate-400">{order.customerName}</p>
                        </div>
                        <span className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-2 py-1 rounded animate-pulse">
                          Preparing
                        </span>
                      </div>
                      <div className="mb-5 bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                        <p className="text-sm text-slate-300 font-light">{order.items}</p>
                      </div>
                      <button 
                        onClick={() => handleUpdateOrderStatus(order.id, 'Completed')}
                        className="w-full bg-slate-800 text-white hover:bg-slate-700 py-3 rounded-lg text-sm font-bold transition-all border border-slate-700 hover:border-slate-600 shadow-sm uppercase tracking-wider"
                      >
                        Mark Ready for Delivery
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
            
          </div>

        </div>
      </div>
    </div>
  );
};

export default RestaurantDashboard;
