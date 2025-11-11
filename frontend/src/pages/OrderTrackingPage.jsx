import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { CheckCircle2, Clock, Package, Bike, MapPin } from 'lucide-react';
import { orderStatuses } from '../mockData';

const OrderTrackingPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [currentStatusIndex, setCurrentStatusIndex] = useState(0);

  useEffect(() => {
    // Load order from localStorage
    const orders = JSON.parse(localStorage.getItem('talabatOrders') || '[]');
    const foundOrder = orders.find(o => o.id === orderId);
    
    if (foundOrder) {
      setOrder(foundOrder);
      const statusIndex = orderStatuses.findIndex(s => s.status === foundOrder.status);
      setCurrentStatusIndex(statusIndex >= 0 ? statusIndex : 0);
    }
  }, [orderId]);

  // Simulate order progression (polling-based)
  useEffect(() => {
    if (!order) return;

    const interval = setInterval(() => {
      setCurrentStatusIndex(prevIndex => {
        if (prevIndex < orderStatuses.length - 1) {
          const newIndex = prevIndex + 1;
          
          // Update order in localStorage
          const orders = JSON.parse(localStorage.getItem('talabatOrders') || '[]');
          const updatedOrders = orders.map(o => 
            o.id === orderId 
              ? { ...o, status: orderStatuses[newIndex].status }
              : o
          );
          localStorage.setItem('talabatOrders', JSON.stringify(updatedOrders));
          
          return newIndex;
        }
        clearInterval(interval);
        return prevIndex;
      });
    }, 8000); // Progress every 8 seconds

    return () => clearInterval(interval);
  }, [order, orderId]);

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Order not found</h2>
          <Button onClick={() => navigate('/')} style={{ backgroundColor: '#FF5A00' }}>
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const currentStatus = orderStatuses[currentStatusIndex];
  const isDelivered = currentStatusIndex === orderStatuses.length - 1;

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle2 className="w-6 h-6" />;
      case 'preparing':
        return <Clock className="w-6 h-6" />;
      case 'pickedup':
        return <Package className="w-6 h-6" />;
      case 'outfordelivery':
        return <Bike className="w-6 h-6" />;
      case 'delivered':
        return <MapPin className="w-6 h-6" />;
      default:
        return <Clock className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 text-gray-900">Track Your Order</h1>
            <p className="text-gray-600">Order ID: {order.id}</p>
          </div>

          {/* Current Status Card */}
          <Card className="mb-8 border-2" style={{ borderColor: isDelivered ? '#22c55e' : '#FF5A00' }}>
            <CardContent className="p-8 text-center">
              <div 
                className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ backgroundColor: isDelivered ? '#22c55e' : '#FF5A00' }}
              >
                <div className="text-white">
                  {getStatusIcon(currentStatus.status)}
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-2" style={{ color: isDelivered ? '#22c55e' : '#FF5A00' }}>
                {currentStatus.label}
              </h2>
              <p className="text-gray-600 text-lg">{currentStatus.description}</p>
              {!isDelivered && (
                <div className="mt-4">
                  <div className="inline-flex items-center gap-2 text-sm text-gray-500">
                    <div className="animate-pulse w-2 h-2 bg-[#FF5A00] rounded-full"></div>
                    Updating in real-time
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Progress Timeline */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-6">Order Progress</h3>
              <div className="relative">
                {orderStatuses.map((status, index) => {
                  const isActive = index <= currentStatusIndex;
                  const isCurrent = index === currentStatusIndex;
                  
                  return (
                    <div key={status.status} className="flex gap-4 mb-8 last:mb-0">
                      {/* Timeline Line */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                            isActive
                              ? 'bg-[#FF5A00] text-white scale-110'
                              : 'bg-gray-200 text-gray-400'
                          } ${isCurrent ? 'ring-4 ring-orange-200' : ''}`}
                        >
                          {getStatusIcon(status.status)}
                        </div>
                        {index < orderStatuses.length - 1 && (
                          <div
                            className={`w-1 flex-1 min-h-[60px] transition-all duration-500 ${
                              index < currentStatusIndex ? 'bg-[#FF5A00]' : 'bg-gray-200'
                            }`}
                          />
                        )}
                      </div>
                      
                      {/* Status Info */}
                      <div className="flex-1 pb-8">
                        <h4 className={`font-bold text-lg mb-1 ${
                          isActive ? 'text-[#FF5A00]' : 'text-gray-400'
                        }`}>
                          {status.label}
                        </h4>
                        <p className={`text-sm ${
                          isActive ? 'text-gray-600' : 'text-gray-400'
                        }`}>
                          {status.description}
                        </p>
                        {isCurrent && (
                          <div className="mt-2 inline-block">
                            <span className="text-xs font-semibold text-[#FF5A00] bg-orange-50 px-3 py-1 rounded-full">
                              Current Status
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Order Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Delivery Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4">Delivery Information</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="text-gray-500">Name</div>
                    <div className="font-semibold">{order.customerInfo.name}</div>
                  </div>
                  <div>
                    <div className="text-gray-500">Phone</div>
                    <div className="font-semibold">{order.customerInfo.phone}</div>
                  </div>
                  <div>
                    <div className="text-gray-500">Address</div>
                    <div className="font-semibold">{order.customerInfo.address}</div>
                  </div>
                  {order.customerInfo.notes && (
                    <div>
                      <div className="text-gray-500">Notes</div>
                      <div className="font-semibold">{order.customerInfo.notes}</div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4">Order Summary</h3>
                <div className="space-y-3">
                  {/* Store */}
                  <div className="flex items-center gap-3 pb-3 border-b">
                    <img
                      src={order.store.image}
                      alt={order.store.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <div className="font-semibold">{order.store.name}</div>
                      <div className="text-sm text-gray-500">{order.items.length} items</div>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="space-y-2 text-sm">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex justify-between">
                        <span className="text-gray-700">{item.quantity}x {item.name}</span>
                        <span className="font-semibold">{(item.price * item.quantity).toFixed(2)} QAR</span>
                      </div>
                    ))}
                  </div>

                  {/* Total */}
                  <div className="pt-3 border-t">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-[#FF5A00]">{order.total.toFixed(2)} QAR</span>
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      Payment: {order.paymentMethod === 'cash' ? 'Cash on Delivery' : order.paymentMethod === 'card' ? 'Credit Card' : 'Digital Wallet'}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <div className="mt-8 flex gap-4 justify-center">
            <Button
              variant="outline"
              onClick={() => navigate('/orders')}
            >
              View All Orders
            </Button>
            <Button
              onClick={() => navigate('/')}
              style={{ backgroundColor: '#FF5A00' }}
            >
              Order Again
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;
