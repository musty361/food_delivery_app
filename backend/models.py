from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    google_id: str
    name: str
    email: str
    avatar: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Store(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str  # 'food' or 'grocery'
    cuisine: Optional[str] = None  # for food
    type: Optional[str] = None  # for grocery
    rating: float
    delivery_time: str
    delivery_fee: float
    min_order: float
    image: str
    offers: List[str] = []
    featured: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class MenuItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    store_id: str
    name: str
    price: float
    description: str
    image: str
    category: str
    available: bool = True

class OrderItem(BaseModel):
    item_id: str
    name: str
    price: float
    quantity: int
    image: str

class CustomerInfo(BaseModel):
    name: str
    phone: str
    address: str
    notes: Optional[str] = None

class StatusHistory(BaseModel):
    status: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class Order(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    order_id: str = Field(default_factory=lambda: 'ORD' + str(int(datetime.utcnow().timestamp() * 1000)))
    user_id: Optional[str] = None
    store_id: str
    store_name: str
    store_image: str
    items: List[OrderItem]
    customer_info: CustomerInfo
    subtotal: float
    delivery_fee: float
    total: float
    payment_method: str
    status: str = 'confirmed'  # confirmed, preparing, pickedup, outfordelivery, delivered
    status_history: List[StatusHistory] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# Request/Response Models
class StoreResponse(BaseModel):
    stores: List[dict]

class OrderCreateRequest(BaseModel):
    store_id: str
    store_name: str
    store_image: str
    items: List[OrderItem]
    customer_info: CustomerInfo
    subtotal: float
    delivery_fee: float
    total: float
    payment_method: str

class OrderResponse(BaseModel):
    order_id: str
    status: str
