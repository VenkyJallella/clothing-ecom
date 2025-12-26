from typing import List, Optional
from datetime import datetime
from sqlmodel import SQLModel, Field, Relationship


class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True)
    password_hash: str
    role: str = Field(default="user")  # 'admin' or 'user'
    full_name: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Category(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str = Field(unique=True)
    image_url: Optional[str] = None
    products: List["Product"] = Relationship(back_populates="category")

class Product(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    description: str
    price: float
    offer_price: Optional[float] = None
    image_url: Optional[str] = None
    is_trending: bool = Field(default=False)
    stock_status: str = Field(default="In Stock")
    
    category_id: Optional[int] = Field(default=None, foreign_key="category.id")
    category: Optional[Category] = Relationship(back_populates="products")
    
    sizes: List["ProductSize"] = Relationship(back_populates="product")

class ProductSize(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    size: str  # S, M, L, XL, XXL
    quantity: int = Field(default=0)
    
    product_id: int = Field(foreign_key="product.id")
    product: Product = Relationship(back_populates="sizes")

class Order(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: Optional[int] = Field(default=None, foreign_key="user.id")
    guest_info: Optional[str] = None # JSON string for guest user details if needed
    
    address_json: str # JSON string storage for address
    total_amount: float
    payment_method: str = Field(default="COD")
    status: str = Field(default="Pending") # Pending, Processing, Delivered, Cancelled
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    items: List["OrderItem"] = Relationship(back_populates="order")

class OrderItem(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    order_id: int = Field(foreign_key="order.id")
    product_id: int = Field(foreign_key="product.id")
    size: str
    quantity: int
    price_at_purchase: float
    
    order: Order = Relationship(back_populates="items")
