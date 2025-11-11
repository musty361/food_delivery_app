// Mock data for Talabat clone

export const restaurants = [
  {
    id: '1',
    name: 'Burger Palace',
    category: 'food',
    cuisine: 'Burgers',
    rating: 4.5,
    deliveryTime: '25-35',
    deliveryFee: 5,
    minOrder: 20,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop',
    offers: ['20% off orders above 50 QAR'],
    featured: true
  },
  {
    id: '2',
    name: 'Pizza Corner',
    category: 'food',
    cuisine: 'Pizza',
    rating: 4.7,
    deliveryTime: '30-40',
    deliveryFee: 7,
    minOrder: 25,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=600&fit=crop',
    offers: [],
    featured: true
  },
  {
    id: '3',
    name: 'Sushi Express',
    category: 'food',
    cuisine: 'Japanese',
    rating: 4.8,
    deliveryTime: '35-45',
    deliveryFee: 10,
    minOrder: 30,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop',
    offers: ['Free delivery on orders above 100 QAR'],
    featured: false
  },
  {
    id: '4',
    name: 'Indian Spice',
    category: 'food',
    cuisine: 'Indian',
    rating: 4.6,
    deliveryTime: '40-50',
    deliveryFee: 8,
    minOrder: 25,
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop',
    offers: [],
    featured: false
  },
  {
    id: '5',
    name: 'Shawarma Hub',
    category: 'food',
    cuisine: 'Arabic',
    rating: 4.4,
    deliveryTime: '20-30',
    deliveryFee: 5,
    minOrder: 15,
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&h=600&fit=crop',
    offers: ['10% off first order'],
    featured: true
  },
  {
    id: '6',
    name: 'Coffee House',
    category: 'food',
    cuisine: 'Cafe',
    rating: 4.3,
    deliveryTime: '15-25',
    deliveryFee: 5,
    minOrder: 10,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=600&fit=crop',
    offers: [],
    featured: false
  }
];

export const groceryStores = [
  {
    id: 'g1',
    name: 'Carrefour',
    category: 'grocery',
    type: 'Supermarket',
    rating: 4.6,
    deliveryTime: '45-60',
    deliveryFee: 10,
    minOrder: 50,
    image: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=800&h=600&fit=crop',
    offers: ['Free delivery on orders above 150 QAR'],
    featured: true
  },
  {
    id: 'g2',
    name: 'Fresh Mart',
    category: 'grocery',
    type: 'Grocery',
    rating: 4.5,
    deliveryTime: '30-45',
    deliveryFee: 8,
    minOrder: 40,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop',
    offers: [],
    featured: true
  },
  {
    id: 'g3',
    name: 'Organic Store',
    category: 'grocery',
    type: 'Organic',
    rating: 4.7,
    deliveryTime: '40-55',
    deliveryFee: 12,
    minOrder: 60,
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&h=600&fit=crop',
    offers: ['10% off on organic products'],
    featured: false
  }
];

export const menuItems = {
  '1': [
    { id: 'm1', name: 'Classic Burger', price: 25, description: 'Beef patty with lettuce, tomato, cheese', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop', category: 'Burgers' },
    { id: 'm2', name: 'Cheese Burger', price: 30, description: 'Double cheese with special sauce', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', category: 'Burgers' },
    { id: 'm3', name: 'Chicken Burger', price: 28, description: 'Grilled chicken with mayo', image: 'https://images.unsplash.com/photo-1562547256-2c5ee93b60b7?w=400&h=300&fit=crop', category: 'Burgers' },
    { id: 'm4', name: 'French Fries', price: 10, description: 'Crispy golden fries', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop', category: 'Sides' },
    { id: 'm5', name: 'Onion Rings', price: 12, description: 'Crunchy onion rings', image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=300&fit=crop', category: 'Sides' },
    { id: 'm6', name: 'Cola', price: 5, description: 'Chilled soft drink', image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=300&fit=crop', category: 'Drinks' }
  ],
  '2': [
    { id: 'p1', name: 'Margherita Pizza', price: 35, description: 'Fresh mozzarella and basil', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop', category: 'Pizza' },
    { id: 'p2', name: 'Pepperoni Pizza', price: 45, description: 'Loaded with pepperoni', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop', category: 'Pizza' },
    { id: 'p3', name: 'Veggie Pizza', price: 40, description: 'Mixed vegetables', image: 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=400&h=300&fit=crop', category: 'Pizza' },
    { id: 'p4', name: 'Garlic Bread', price: 15, description: 'Toasted with garlic butter', image: 'https://images.unsplash.com/photo-1573140401552-3fab0b24306f?w=400&h=300&fit=crop', category: 'Sides' }
  ],
  '3': [
    { id: 's1', name: 'California Roll', price: 40, description: '8 pieces with avocado', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop', category: 'Sushi' },
    { id: 's2', name: 'Salmon Nigiri', price: 50, description: '6 pieces fresh salmon', image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&h=300&fit=crop', category: 'Sushi' },
    { id: 's3', name: 'Miso Soup', price: 15, description: 'Traditional Japanese soup', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop', category: 'Soups' }
  ],
  'g1': [
    { id: 'gr1', name: 'Fresh Milk', price: 8, description: '1 Liter full cream', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop', category: 'Dairy' },
    { id: 'gr2', name: 'Whole Wheat Bread', price: 6, description: 'Fresh baked', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop', category: 'Bakery' },
    { id: 'gr3', name: 'Eggs (12 pack)', price: 12, description: 'Farm fresh eggs', image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=300&fit=crop', category: 'Dairy' },
    { id: 'gr4', name: 'Tomatoes', price: 10, description: '1 kg fresh tomatoes', image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=300&fit=crop', category: 'Vegetables' },
    { id: 'gr5', name: 'Bananas', price: 8, description: '1 kg ripe bananas', image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400&h=300&fit=crop', category: 'Fruits' }
  ]
};

export const cuisineTypes = ['All', 'Burgers', 'Pizza', 'Japanese', 'Indian', 'Arabic', 'Cafe'];

export const groceryTypes = ['All', 'Supermarket', 'Grocery', 'Organic'];

// Order tracking statuses
export const orderStatuses = [
  { status: 'confirmed', label: 'Order Confirmed', description: 'Your order has been confirmed' },
  { status: 'preparing', label: 'Preparing', description: 'Restaurant is preparing your order' },
  { status: 'pickedup', label: 'Picked Up', description: 'Rider has picked up your order' },
  { status: 'outfordelivery', label: 'Out for Delivery', description: 'Your order is on the way' },
  { status: 'delivered', label: 'Delivered', description: 'Order has been delivered' }
];
