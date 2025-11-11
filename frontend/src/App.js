import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import HomePage from './pages/HomePage';
import StorePage from './pages/StorePage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import AccountPage from './pages/AccountPage';
import { CartProvider } from './context/CartContext';
import { Toaster } from './components/ui/sonner';
import BottomNav from './components/BottomNav';

function App() {
  return (
    <CartProvider>
      <div className="App">
        <BrowserRouter>
          <div className="pb-16">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/store/:storeId" element={<StorePage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/track/:orderId" element={<OrderTrackingPage />} />
              <Route path="/orders" element={<OrderHistoryPage />} />
              <Route path="/account" element={<AccountPage />} />
            </Routes>
          </div>
          <BottomNav />
        </BrowserRouter>
        <Toaster position="top-center" />
      </div>
    </CartProvider>
  );
}

export default App;
