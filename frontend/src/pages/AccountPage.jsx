import React from 'react';
import MobileHeader from '../components/MobileHeader';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { User, MapPin, CreditCard, Bell, HelpCircle, LogOut } from 'lucide-react';

const AccountPage = () => {
  const menuItems = [
    { icon: User, label: 'Profile', description: 'Manage your account' },
    { icon: MapPin, label: 'Addresses', description: 'Saved delivery addresses' },
    { icon: CreditCard, label: 'Payment Methods', description: 'Manage payment options' },
    { icon: Bell, label: 'Notifications', description: 'Notification preferences' },
    { icon: HelpCircle, label: 'Help & Support', description: 'Get help with your orders' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <MobileHeader title="Account" />
      
      <div className="px-4 py-4">
        {/* Profile Section */}
        <Card className="mb-4">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#FF5A00] flex items-center justify-center text-white text-2xl font-bold">
                G
              </div>
              <div className="flex-1">
                <h2 className="font-bold text-lg">Guest User</h2>
                <p className="text-sm text-gray-500">Sign in to sync your orders</p>
              </div>
            </div>
            <Button 
              className="w-full mt-4"
              style={{ backgroundColor: '#FF5A00' }}
            >
              Sign in with Google
            </Button>
          </CardContent>
        </Card>

        {/* Menu Items */}
        <Card>
          <CardContent className="p-0">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50 active:bg-gray-100 transition-colors ${
                    index !== menuItems.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-gray-700" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold">{item.label}</div>
                    <div className="text-sm text-gray-500">{item.description}</div>
                  </div>
                </button>
              );
            })}
          </CardContent>
        </Card>

        {/* Sign Out */}
        <button className="w-full flex items-center justify-center gap-2 mt-4 py-3 text-red-600 font-semibold">
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>

        {/* App Version */}
        <div className="text-center mt-8 text-xs text-gray-400">
          Talabat Clone v1.0.0
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
