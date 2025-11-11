import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItems, currentStore, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();

  const subtotal = getCartTotal();
  const deliveryFee = currentStore?.deliveryFee || 0;
  const total = subtotal + deliveryFee;
  const meetsMinOrder = subtotal >= (currentStore?.minOrder || 0);

  const handleCheckout = () => {
    if (!meetsMinOrder) {
      toast.error(`Minimum order amount is ${currentStore?.minOrder} QAR`);
      return;
    }
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto text-center">
            <ShoppingBag className="w-24 h-24 mx-auto text-gray-300 mb-6" />
            <h2 className="text-2xl font-bold mb-2 text-gray-900">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">Add some delicious items to get started!</p>
            <Button
              onClick={() => navigate('/')}
              style={{ backgroundColor: '#FF5A00' }}
              className="px-8 py-6 text-lg"
            >
              Browse Restaurants
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Your Cart</h1>
            <Button
              variant="outline"
              onClick={() => {
                if (window.confirm('Are you sure you want to clear your cart?')) {
                  clearCart();
                  toast.success('Cart cleared');
                }
              }}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear Cart
            </Button>
          </div>

          {/* Store Info */}
          {currentStore && (
            <div className="bg-white rounded-lg p-6 mb-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-4">
                <img
                  src={currentStore.image}
                  alt={currentStore.name}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div>
                  <h3 className="font-bold text-lg">{currentStore.name}</h3>
                  <p className="text-sm text-gray-600">
                    Delivery time: {currentStore.deliveryTime} min
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Cart Items */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 divide-y">
            {cartItems.map((item) => (
              <div key={item.id} className="p-6">
                <div className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-lg">{item.name}</h3>
                        <p className="text-sm text-gray-600">{item.description}</p>
                      </div>
                      <button
                        onClick={() => {
                          removeFromCart(item.id);
                          toast.success(`${item.name} removed from cart`);
                        }}
                        className="text-red-600 hover:text-red-700 p-2"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-3 border rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 hover:bg-gray-100 transition-colors"
                        >
                          <Minus className="w-5 h-5" />
                        </button>
                        <span className="font-semibold w-12 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-gray-100 transition-colors"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                      <span className="text-xl font-bold text-[#FF5A00]">
                        {(item.price * item.quantity).toFixed(2)} QAR
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg p-6 mt-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg mb-4">Order Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span className="font-semibold">{subtotal.toFixed(2)} QAR</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Delivery Fee</span>
                <span className="font-semibold">{deliveryFee.toFixed(2)} QAR</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="text-[#FF5A00]">{total.toFixed(2)} QAR</span>
              </div>
              {!meetsMinOrder && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 text-sm text-orange-800">
                  Add {(currentStore.minOrder - subtotal).toFixed(2)} QAR more to meet the minimum order
                </div>
              )}
            </div>
            <Button
              onClick={handleCheckout}
              disabled={!meetsMinOrder}
              className="w-full mt-6 py-6 text-lg font-semibold"
              style={{ backgroundColor: meetsMinOrder ? '#FF5A00' : '#ccc' }}
            >
              Proceed to Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
