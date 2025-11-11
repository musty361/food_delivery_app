import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MobileHeader from '../components/MobileHeader';
import { restaurants, groceryStores, menuItems } from '../mockData';
import { Star, Clock, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

const StorePage = () => {
  const { storeId } = useParams();
  const navigate = useNavigate();
  const { addToCart, currentStore, cartItems, getCartTotal } = useCart();
  const [itemQuantities, setItemQuantities] = useState({});

  const allStores = [...restaurants, ...groceryStores];
  const store = allStores.find(s => s.id === storeId);
  const items = menuItems[storeId] || [];

  if (!store) {
    return (
      <div className="min-h-screen bg-gray-50">
        <MobileHeader title="Not Found" showBack />
        <div className="px-4 py-12 text-center">
          <h2 className="text-xl font-bold mb-4">Store not found</h2>
          <Button onClick={() => navigate('/')} style={{ backgroundColor: '#FF5A00' }}>
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  const handleQuantityChange = (itemId, delta) => {
    setItemQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + delta)
    }));
  };

  const handleAddToCart = (item) => {
    const quantity = itemQuantities[item.id] || 1;
    
    // Check if switching stores
    if (currentStore && currentStore.id !== store.id) {
      if (window.confirm(`Clear cart items from ${currentStore.name} and add items from ${store.name}?`)) {
        addToCart(item, store);
        toast.success(`${item.name} added to cart!`);
        setItemQuantities({ [item.id]: 1 });
      }
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart(item, store);
    }
    toast.success(`${item.name} ${quantity > 1 ? `(x${quantity})` : ''} added to cart!`);
    setItemQuantities(prev => ({ ...prev, [item.id]: 0 }));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <MobileHeader 
        title={store.name} 
        showBack 
        rightContent={
          cartItems.length > 0 && (
            <button
              onClick={() => navigate('/cart')}
              className="relative p-2"
            >
              <ShoppingCart className="w-6 h-6 text-white" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartItems.length}
              </span>
            </button>
          )
        }
      />
      
      {/* Store Header */}
      <div className="bg-white border-b">
        <div className="relative h-48 overflow-hidden">
          <img
            src={store.image}
            alt={store.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <h1 className="text-2xl font-bold mb-2">{store.name}</h1>
            <div className="flex items-center gap-3 text-sm flex-wrap">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{store.rating}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{store.deliveryTime} min</span>
              </div>
              <span>•</span>
              <span>Delivery: {store.deliveryFee} QAR</span>
            </div>
            <div className="text-sm mt-1">
              <span>Min order: {store.minOrder} QAR</span>
            </div>
          </div>
        </div>

        {store.offers && store.offers.length > 0 && (
          <div className="bg-orange-50 border-b">
            <div className="container mx-auto px-6 py-3">
              <div className="flex items-center gap-2">
                <Badge className="bg-[#FF5A00] text-white">
                  OFFER
                </Badge>
                <span className="text-gray-700 font-medium">{store.offers[0]}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Menu Items */}
      <div className="px-4 py-6">
        {Object.keys(groupedItems).length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No items available at the moment.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedItems).map(([category, categoryItems]) => (
              <div key={category}>
                <h2 className="text-xl font-bold mb-4 text-gray-900 sticky top-16 bg-gray-50 py-2 z-10">{category}</h2>
                <div className="space-y-4">
                  {categoryItems.map((item) => {
                    const quantity = itemQuantities[item.id] || 1;
                    const itemInCart = cartItems.find(ci => ci.id === item.id);
                    
                    return (
                      <div
                        key={item.id}
                        className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 flex"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-24 h-24 object-cover flex-shrink-0"
                        />
                        <div className="p-3 flex-1 flex flex-col">
                          <div className="flex-1">
                            <h3 className="font-bold text-base mb-1">{item.name}</h3>
                            <p className="text-sm text-gray-600 mb-2 line-clamp-2">{item.description}</p>
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-lg font-bold text-[#FF5A00]">{item.price} QAR</span>
                              {itemInCart && (
                                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                  In cart: {itemInCart.quantity}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center border rounded-lg">
                              <button
                                onClick={() => handleQuantityChange(item.id, -1)}
                                className="p-1.5 hover:bg-gray-100 transition-colors"
                                disabled={quantity <= 1}
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-semibold w-6 text-center text-sm">{quantity}</span>
                              <button
                                onClick={() => handleQuantityChange(item.id, 1)}
                                className="p-1.5 hover:bg-gray-100 transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <Button
                              onClick={() => handleAddToCart(item)}
                              className="flex-1 h-8 text-sm"
                              style={{ backgroundColor: '#FF5A00' }}
                            >
                              Add to Cart
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Fixed Cart Button */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 z-20">
          <Button
            onClick={() => navigate('/cart')}
            className="w-full flex items-center justify-between"
            style={{ backgroundColor: '#FF5A00' }}
          >
            <span>View Cart ({cartItems.length} items)</span>
            <span>{getCartTotal()} QAR</span>
          </Button>
        </div>
      )}
    </div>
  );
};

export default StorePage;
