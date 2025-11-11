import React, { useState } from 'react';
import Header from '../components/Header';
import { restaurants, groceryStores, cuisineTypes, groceryTypes } from '../mockData';
import { Search, Star, Clock, MapPin } from 'lucide-react';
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
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group border border-gray-100"
    >
      <div className="relative overflow-hidden">
        <img
          src={store.image}
          alt={store.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {store.offers && store.offers.length > 0 && (
          <div className="absolute top-3 left-3">
            <Badge className="bg-red-500 text-white font-semibold">
              {store.offers[0]}
            </Badge>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 group-hover:text-[#FF5A00] transition-colors">
          {store.name}
        </h3>
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{store.rating}</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{store.deliveryTime} min</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Delivery: {store.deliveryFee} QAR</span>
          <span className="text-gray-500">Min: {store.minOrder} QAR</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-50 to-orange-100 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Your favorite food & groceries,
              <span className="text-[#FF5A00]"> delivered</span>
            </h1>
            <p className="text-gray-600 mb-8 text-lg">
              Order from the best restaurants and stores in Qatar
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search for restaurants, cuisines, or items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 text-lg rounded-full shadow-md border-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="grid w-full max-w-md grid-cols-2 h-12">
              <TabsTrigger value="food" className="text-base data-[state=active]:bg-[#FF5A00] data-[state=active]:text-white">
                Food Delivery
              </TabsTrigger>
              <TabsTrigger value="grocery" className="text-base data-[state=active]:bg-[#FF5A00] data-[state=active]:text-white">
                Grocery
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Food Tab */}
          <TabsContent value="food" className="mt-6">
            {/* Cuisine Filter */}
            <div className="mb-6 overflow-x-auto pb-2">
              <div className="flex gap-2 min-w-max">
                {cuisineTypes.map((cuisine) => (
                  <button
                    key={cuisine}
                    onClick={() => setSelectedCuisine(cuisine)}
                    className={`px-4 py-2 rounded-full font-medium transition-all ${
                      selectedCuisine === cuisine
                        ? 'bg-[#FF5A00] text-white shadow-md'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border'
                    }`}
                  >
                    {cuisine}
                  </button>
                ))}
              </div>
            </div>

            {/* Featured Restaurants */}
            {filteredRestaurants.some(r => r.featured) && (
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">Featured Restaurants</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredRestaurants.filter(r => r.featured).map((restaurant) => (
                    <StoreCard key={restaurant.id} store={restaurant} />
                  ))}
                </div>
              </div>
            )}

            {/* All Restaurants */}
            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">
                {selectedCuisine === 'All' ? 'All Restaurants' : `${selectedCuisine} Restaurants`}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRestaurants.map((restaurant) => (
                  <StoreCard key={restaurant.id} store={restaurant} />
                ))}
              </div>
              {filteredRestaurants.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No restaurants found matching your search.</p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Grocery Tab */}
          <TabsContent value="grocery" className="mt-6">
            {/* Grocery Type Filter */}
            <div className="mb-6 overflow-x-auto pb-2">
              <div className="flex gap-2 min-w-max">
                {groceryTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedGroceryType(type)}
                    className={`px-4 py-2 rounded-full font-medium transition-all ${
                      selectedGroceryType === type
                        ? 'bg-[#FF5A00] text-white shadow-md'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Grocery Stores */}
            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Grocery Stores</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGroceryStores.map((store) => (
                  <StoreCard key={store.id} store={store} />
                ))}
              </div>
              {filteredGroceryStores.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No grocery stores found matching your search.</p>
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
