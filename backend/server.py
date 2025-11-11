from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
from datetime import datetime
from models import Order, OrderCreateRequest, OrderResponse, StatusHistory
from seed_data import restaurants, grocery_stores, menu_items


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# Routes
@api_router.get("/")
async def root():
    return {"message": "Talabat Clone API"}


@api_router.get("/stores")
async def get_stores(
    category: Optional[str] = Query(None),
    cuisine: Optional[str] = Query(None),
    type: Optional[str] = Query(None),
    search: Optional[str] = Query(None)
):
    """Get all stores with optional filtering"""
    all_stores = restaurants + grocery_stores
    
    # Filter by category
    if category:
        all_stores = [s for s in all_stores if s.get('category') == category]
    
    # Filter by cuisine (for restaurants)
    if cuisine and cuisine != 'All':
        all_stores = [s for s in all_stores if s.get('cuisine') == cuisine]
    
    # Filter by type (for grocery stores)
    if type and type != 'All':
        all_stores = [s for s in all_stores if s.get('type') == type]
    
    # Search
    if search:
        search_lower = search.lower()
        all_stores = [s for s in all_stores if 
                     search_lower in s.get('name', '').lower() or
                     search_lower in s.get('cuisine', '').lower() or
                     search_lower in s.get('type', '').lower()]
    
    return {"stores": all_stores}


@api_router.get("/stores/{store_id}")
async def get_store(store_id: str):
    """Get store details with menu items"""
    all_stores = restaurants + grocery_stores
    store = next((s for s in all_stores if s['id'] == store_id), None)
    
    if not store:
        raise HTTPException(status_code=404, detail="Store not found")
    
    items = menu_items.get(store_id, [])
    
    return {"store": store, "items": items}


@api_router.post("/orders", response_model=OrderResponse)
async def create_order(order_request: OrderCreateRequest):
    """Create a new order"""
    # Create order object
    order = Order(
        store_id=order_request.store_id,
        store_name=order_request.store_name,
        store_image=order_request.store_image,
        items=order_request.items,
        customer_info=order_request.customer_info,
        subtotal=order_request.subtotal,
        delivery_fee=order_request.delivery_fee,
        total=order_request.total,
        payment_method=order_request.payment_method,
        status='confirmed',
        status_history=[StatusHistory(status='confirmed')]
    )
    
    # Save to database
    order_dict = order.dict()
    await db.orders.insert_one(order_dict)
    
    logger.info(f"Order created: {order.order_id}")
    
    return OrderResponse(order_id=order.order_id, status=order.status)


@api_router.get("/orders/{order_id}")
async def get_order(order_id: str):
    """Get order details"""
    order = await db.orders.find_one({"order_id": order_id})
    
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    # Remove MongoDB _id
    order.pop('_id', None)
    
    return order


@api_router.get("/orders")
async def get_orders(user_id: Optional[str] = Query(None)):
    """Get all orders (optionally filtered by user)"""
    query = {}
    if user_id:
        query['user_id'] = user_id
    
    orders = await db.orders.find(query).sort('created_at', -1).to_list(100)
    
    # Remove MongoDB _id from all orders
    for order in orders:
        order.pop('_id', None)
    
    return {"orders": orders}


@api_router.get("/orders/{order_id}/status")
async def get_order_status(order_id: str):
    """Get current order status (for polling)"""
    order = await db.orders.find_one({"order_id": order_id}, {"status": 1, "updated_at": 1})
    
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    return {
        "status": order.get('status'),
        "updated_at": order.get('updated_at')
    }


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()