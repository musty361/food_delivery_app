# Talabat Clone - Backend Integration Contracts

## API Endpoints

### Authentication
- `POST /api/auth/google` - Google OAuth login (Emergent integration)
  - Response: `{ user: { id, name, email, avatar }, token }`

### Restaurants & Stores
- `GET /api/stores` - Get all restaurants and grocery stores
  - Query params: `?category=food|grocery&cuisine=&type=&search=`
  - Response: `{ stores: [...] }`
  
- `GET /api/stores/:storeId` - Get store details with menu items
  - Response: `{ store: {...}, items: [...] }`

### Orders
- `POST /api/orders` - Create new order
  - Body: `{ items, storeId, customerInfo, paymentMethod, total }`
  - Response: `{ orderId, status: 'confirmed' }`
  
- `GET /api/orders` - Get user's order history
  - Query: `?userId=`
  - Response: `{ orders: [...] }`
  
- `GET /api/orders/:orderId` - Get order details with tracking
  - Response: `{ order: {...}, currentStatus, statusHistory: [...] }`
  
- `GET /api/orders/:orderId/status` - Poll for order status updates
  - Response: `{ status, updatedAt }`

## Mocked Data to Replace

### In mockData.js
1. **restaurants** array → Database: `restaurants` collection
2. **groceryStores** array → Database: `stores` collection
3. **menuItems** object → Database: `menu_items` collection (with storeId reference)

### In localStorage (Frontend)
1. **talabatCart** → Will be synced with backend after auth
2. **talabatCurrentStore** → Session-based, kept in frontend
3. **talabatOrders** → Database: `orders` collection

## Database Schema

### Collections

#### users
```javascript
{
  _id: ObjectId,
  googleId: String,
  name: String,
  email: String,
  avatar: String,
  createdAt: Date
}
```

#### stores
```javascript
{
  _id: ObjectId,
  name: String,
  category: String, // 'food' | 'grocery'
  cuisine: String, // for food
  type: String, // for grocery
  rating: Number,
  deliveryTime: String,
  deliveryFee: Number,
  minOrder: Number,
  image: String,
  offers: [String],
  featured: Boolean,
  createdAt: Date
}
```

#### menu_items
```javascript
{
  _id: ObjectId,
  storeId: ObjectId,
  name: String,
  price: Number,
  description: String,
  image: String,
  category: String,
  available: Boolean
}
```

#### orders
```javascript
{
  _id: ObjectId,
  orderId: String, // 'ORD1234567890'
  userId: ObjectId,
  storeId: ObjectId,
  items: [{
    itemId: ObjectId,
    name: String,
    price: Number,
    quantity: Number,
    image: String
  }],
  customerInfo: {
    name: String,
    phone: String,
    address: String,
    notes: String
  },
  subtotal: Number,
  deliveryFee: Number,
  total: Number,
  paymentMethod: String,
  status: String, // 'confirmed' | 'preparing' | 'pickedup' | 'outfordelivery' | 'delivered'
  statusHistory: [{
    status: String,
    timestamp: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

## Frontend-Backend Integration Plan

### Phase 1: Database Setup
1. Seed database with mock restaurant/grocery data
2. Seed menu items for each store

### Phase 2: Store & Menu APIs
1. Replace mock data calls with API calls in HomePage
2. Replace mock data calls with API calls in StorePage
3. Test search and filtering

### Phase 3: Authentication
1. Integrate Emergent Google OAuth
2. Add AuthContext to manage user state
3. Protect order-related routes

### Phase 4: Order Management
1. Implement order creation API
2. Implement order tracking with status updates
3. Replace localStorage orders with database
4. Add polling mechanism for real-time tracking (8-second intervals)

### Phase 5: Testing
1. Test complete user flow (browse → cart → checkout → tracking)
2. Test order status progression
3. Test authentication flow

## Order Status Progression Logic

Server-side simulation for tracking:
- Every 8 seconds, advance order status to next stage
- Stages: confirmed → preparing → pickedup → outfordelivery → delivered
- Store status change timestamps in statusHistory

## Notes
- All payments are **mocked** - no real payment processing
- Order tracking uses **polling** (GET requests every 8 seconds) instead of WebSockets
- Images are from Unsplash (external URLs)
- Mobile-first responsive design with bottom navigation
