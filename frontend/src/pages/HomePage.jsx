import React, { useState } from 'react';
import { restaurants, groceryStores, cuisineTypes, groceryTypes } from '../mockData';
import { Search, Star, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';

const HomePage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [selectedGroceryType, setSelectedGroceryType] = useState('All');
  const [activeTab, setActiveTab] = useState('food');

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCuisine = selectedCuisine === 'All' || restaurant.cuisine === selectedCuisine;
    return matchesSearch && matchesCuisine;
  });

  const filteredGroceryStores = groceryStores.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         store.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedGroceryType === 'All' || store.type === selectedGroceryType;
    return matchesSearch && matchesType;
  });

  const StoreCard = ({ store }) => (
    <div
      onClick={() => navigate(`/store/${store.id}`)}
      className="bg-white rounded-xl overflow-hidden shadow-sm active:scale-98 transition-transform"
    >
      <div className="relative">
        <img
          src={store.image}
          alt={store.name}
          className="w-full h-40 object-cover"
        />
        {store.offers && store.offers.length > 0 && (
          <div className="absolute top-2 left-2">
            <Badge className="bg-red-500 text-white font-semibold text-xs">
              {store.offers[0]}
            </Badge>
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-bold text-base mb-1.5 truncate">
          {store.name}
        </h3>
        <div className="flex items-center gap-3 text-xs text-gray-600 mb-2">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{store.rating}</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{store.deliveryTime} min</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>Delivery: {store.deliveryFee} QAR</span>
          <span>Min: {store.minOrder} QAR</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-xl font-bold" style={{ color: '#FF5A00' }}>talabat</h1>
            <div className="text-xs text-gray-600">
              <div className="font-semibold">Deliver to</div>
              <div className="text-right">Doha, Qatar</div>
            </div>
          </div>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search restaurants, groceries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 text-sm rounded-full border-gray-200"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 py-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4 h-10">
            <TabsTrigger value="food" className="text-sm data-[state=active]:bg-[#FF5A00] data-[state=active]:text-white">
              Food
            </TabsTrigger>
            <TabsTrigger value="grocery" className="text-sm data-[state=active]:bg-[#FF5A00] data-[state=active]:text-white">
              Grocery
            </TabsTrigger>
          </TabsList>

          {/* Food Tab */}
          <TabsContent value="food" className="mt-0">
            {/* Cuisine Filter */}
            <div className="mb-4 overflow-x-auto scrollbar-hide">
              <div className="flex gap-2 pb-2">
                {cuisineTypes.map((cuisine) => (
                  <button
                    key={cuisine}
                    onClick={() => setSelectedCuisine(cuisine)}
                    className={`px-3 py-1.5 rounded-full font-medium text-sm whitespace-nowrap transition-all ${
                      selectedCuisine === cuisine
                        ? 'bg-[#FF5A00] text-white shadow-md'
                        : 'bg-white text-gray-700 border'
                    }`}
                  >
                    {cuisine}
                  </button>
                ))}
              </div>
            </div>

            {/* Featured */}
            {filteredRestaurants.some(r => r.featured) && (
              <div className="mb-6">
                <h2 className="text-lg font-bold mb-3 text-gray-900">Featured</h2>
                <div className="grid grid-cols-2 gap-3">
                  {filteredRestaurants.filter(r => r.featured).map((restaurant) => (
                    <StoreCard key={restaurant.id} store={restaurant} />
                  ))}
                </div>
              </div>
            )}

            {/* All Restaurants */}
            <div>
              <h2 className="text-lg font-bold mb-3 text-gray-900">All Restaurants</h2>
              <div className="grid grid-cols-2 gap-3">
                {filteredRestaurants.map((restaurant) => (
                  <StoreCard key={restaurant.id} store={restaurant} />
                ))}
              </div>
              {filteredRestaurants.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  No restaurants found
                </div>
              )}
            </div>
          </TabsContent>

          {/* Grocery Tab */}
          <TabsContent value="grocery" className="mt-0">
            <div className="mb-4 overflow-x-auto scrollbar-hide">
              <div className="flex gap-2 pb-2">
                {groceryTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedGroceryType(type)}
                    className={`px-3 py-1.5 rounded-full font-medium text-sm whitespace-nowrap transition-all ${
                      selectedGroceryType === type
                        ? 'bg-[#FF5A00] text-white shadow-md'
                        : 'bg-white text-gray-700 border'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3 text-gray-900">Grocery Stores</h2>
              <div className="grid grid-cols-2 gap-3">
                {filteredGroceryStores.map((store) => (
                  <StoreCard key={store.id} store={store} />
                ))}
              </div>
              {filteredGroceryStores.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  No stores found
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default HomePage;
