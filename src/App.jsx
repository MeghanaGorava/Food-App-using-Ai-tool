import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Register from './pages/Register';
import Login from './pages/Login';
import CustomerDashboard from './pages/CustomerDashboard';
import CustomerDashboard from './pages/CustomerDashboard';
import RestaurantDashboard from './pages/RestaurantDashboard';
import Menu from './pages/Menu';
import OrderStatus from './pages/OrderStatus';
import Checkout from './pages/Checkout';
import ProtectedRoute from './components/ProtectedRoute';
import { CartProvider } from './context/CartContext';
import CartDrawer from './components/CartDrawer';

function App() {
  return (
    <CartProvider>
      <Router>
        <CartDrawer />
        <Routes>
          <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/menu/:id" element={<Menu />} />
        
        {/* Protected Routes */}
        <Route 
          path="/customer-dashboard" 
          element={
            <ProtectedRoute allowedRole="customer">
              <CustomerDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/order/:id" 
          element={
            <ProtectedRoute allowedRole="customer">
              <OrderStatus />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/checkout" 
          element={
            <ProtectedRoute allowedRole="customer">
              <Checkout />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/restaurant-dashboard" 
          element={
            <ProtectedRoute allowedRole="restaurant">
              <RestaurantDashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
    </CartProvider>
  )
}

export default App;
