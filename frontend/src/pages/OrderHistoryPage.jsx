import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Package, Clock } from 'lucide-react';
import { orderStatuses } from '../mockData';

const OrderHistoryPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Load orders from localStorage
    const storedOrders = JSON.parse(localStorage.getItem('talabatOrders') || '[]');
    // Sort by timestamp (newest first)
    const sortedOrders = storedOrders.sort((a, b) => 
      new Date(b.timestamp) - new Date(a.timestamp)
    );
    setOrders(sortedOrders);
  }, []);

  const getStatusLabel = (status) => {
    const statusObj = orderStatuses.find(s => s.status === status);
    return statusObj ? statusObj.label : status;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'preparing':
        return 'bg-yellow-100 text-yellow-800';
      case 'pickedup':
        return 'bg-purple-100 text-purple-800';
      case 'outfordelivery':
        return 'bg-orange-100 text-orange-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto text-center">
            <Package className="w-24 h-24 mx-auto text-gray-300 mb-6" />
            <h2 className="text-2xl font-bold mb-2 text-gray-900">No orders yet</h2>
            <p className="text-gray-600 mb-8">Start ordering to see your order history!</p>
            <Button
              onClick={() => navigate('/')}
              style={{ backgroundColor: '#FF5A00' }}
              className="px-8 py-6 text-lg"
            >
              Browse Now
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
          <h1 className="text-3xl font-bold mb-8 text-gray-900">Order History</h1>

          <div className="space-y-4">
            {orders.map((order) => (
              <Card key={order.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    {/* Left Side - Order Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <img
                          src={order.store.image}
                          alt={order.store.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div>
                          <h3 className="font-bold text-lg">{order.store.name}</h3>
                          <p className="text-sm text-gray-500">
                            {order.items.length} items • {order.total.toFixed(2)} QAR
                          </p>
                        </div>
                      </div>

                      {/* Order Items */}
                      <div className="text-sm text-gray-600 mb-2">
                        {order.items.slice(0, 2).map((item, index) => (
                          <span key={item.id}>
                            {item.quantity}x {item.name}
                            {index < Math.min(order.items.length, 2) - 1 && ', '}
                          </span>
                        ))}
                        {order.items.length > 2 && (
                          <span> and {order.items.length - 2} more...</span>
                        )}
                      </div>

                      {/* Order Date */}
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>{formatDate(order.timestamp)}</span>
                      </div>
                    </div>

                    {/* Right Side - Status and Actions */}
                    <div className="flex flex-col items-end gap-3">
                      <Badge className={`${getStatusColor(order.status)} font-semibold px-3 py-1`}>
                        {getStatusLabel(order.status)}
                      </Badge>
                      
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate(`/track/${order.id}`)}
                        >
                          Track Order
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => navigate(`/store/${order.store.id}`)}
                          style={{ backgroundColor: '#FF5A00' }}
                        >
                          Reorder
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Order ID */}
                  <div className="mt-4 pt-4 border-t text-xs text-gray-400">
                    Order ID: {order.id}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderHistoryPage;
