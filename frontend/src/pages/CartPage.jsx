import React from 'react';
import { useNavigate } from 'react-router-dom';
import MobileHeader from '../components/MobileHeader';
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
        <MobileHeader title="Cart" />
        <div className="px-4 py-16 text-center">
          <ShoppingBag className="w-24 h-24 mx-auto text-gray-300 mb-6" />
          <h2 className="text-xl font-bold mb-2 text-gray-900">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Add some delicious items to get started!</p>
          <Button
            onClick={() => navigate('/')}
            style={{ backgroundColor: '#FF5A00' }}
            className="px-8 py-6"
          >
            Browse Restaurants
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      <MobileHeader 
        title="Cart" 
        rightContent={
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to clear your cart?')) {
                clearCart();
                toast.success('Cart cleared');
              }
            }}
            className="text-red-600 hover:text-red-700 text-sm font-semibold"
          >
            Clear
          </button>
        }
      />
      
      <div className="px-4 py-4">
        {/* Store Info */}
        {currentStore && (
          <div className="bg-white rounded-lg p-4 mb-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <img
                src={currentStore.image}
                alt={currentStore.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div>
                <h3 className="font-bold text-base">{currentStore.name}</h3>
                <p className="text-sm text-gray-600">
                  Delivery time: {currentStore.deliveryTime} min
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="space-y-3 mb-4">
          {cartItems.map((item) => (
            <div key={item.id} className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
              <div className="flex gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-base truncate">{item.name}</h3>
                      <p className="text-sm text-gray-600 line-clamp-1">{item.description}</p>
                    </div>
                    <button
                      onClick={() => {
                        removeFromCart(item.id);
                        toast.success(`${item.name} removed`);
                      }}
                      className="text-red-600 hover:text-red-700 p-1 ml-2 flex-shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 hover:bg-gray-100 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-semibold w-10 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 hover:bg-gray-100 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-base font-bold text-[#FF5A00]">
                      {(item.price * item.quantity).toFixed(2)} QAR
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Checkout Panel */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t shadow-lg">
        <div className="px-4 py-4">
          <div className="space-y-2 mb-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Subtotal</span>
              <span className="font-semibold">{subtotal.toFixed(2)} QAR</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Delivery Fee</span>
              <span className="font-semibold">{deliveryFee.toFixed(2)} QAR</span>
            </div>
            <div className="border-t pt-2 flex justify-between font-bold">
              <span>Total</span>
              <span className="text-[#FF5A00]">{total.toFixed(2)} QAR</span>
            </div>
          </div>
          {!meetsMinOrder && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-2 mb-3 text-sm text-orange-800">
              Add {(currentStore.minOrder - subtotal).toFixed(2)} QAR more to meet minimum order
            </div>
          )}
          <Button
            onClick={handleCheckout}
            disabled={!meetsMinOrder}
            className="w-full py-6 text-base font-semibold"
            style={{ backgroundColor: meetsMinOrder ? '#FF5A00' : '#ccc' }}
          >
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
