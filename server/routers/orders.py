from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from server.database import get_session
from server.models import Order, OrderItem, Product, ProductSize, User
from server.auth import get_current_user
from pydantic import BaseModel
import json

router = APIRouter(prefix="/orders", tags=["Orders"])

class OrderItemSchema(BaseModel):
    product_id: int
    size: str
    quantity: int

class OrderCreate(BaseModel):
    items: List[OrderItemSchema]
    address: dict
    payment_method: str = "COD"

@router.post("/", response_model=Order)
def place_order(order_data: OrderCreate, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    total_amount = 0.0
    db_items = []
    
    # Calculate total and check stock
    for item in order_data.items:
        # Find Product Size Stock
        statement = select(ProductSize).join(Product).where(
            ProductSize.product_id == item.product_id, 
            ProductSize.size == item.size
        )
        stock_item = session.exec(statement).first()
        
        if not stock_item or stock_item.quantity < item.quantity:
            raise HTTPException(status_code=400, detail=f"Stock not sufficient for Product ID {item.product_id} Size {item.size}")
        
        product = session.get(Product, item.product_id)
        if not product:
            raise HTTPException(status_code=404, detail="Product not found")

        # Determine price (offer vs regular)
        price = product.offer_price if product.offer_price else product.price
        total_amount += price * item.quantity
        
        # Deduct Stock
        stock_item.quantity -= item.quantity
        session.add(stock_item)
        
        # Prepare Order Item
        db_item = OrderItem(
            product_id=item.product_id,
            size=item.size,
            quantity=item.quantity,
            price_at_purchase=price
        )
        db_items.append(db_item)
    
    # Create Order
    new_order = Order(
        user_id=current_user.id,
        address_json=json.dumps(order_data.address),
        total_amount=total_amount,
        payment_method=order_data.payment_method,
        status="Pending"
    )
    session.add(new_order)
    session.commit()
    session.refresh(new_order)
    
    # Link items to order
    for db_item in db_items:
        db_item.order_id = new_order.id
        session.add(db_item)
    
    session.commit()
    session.refresh(new_order)
    return new_order

@router.get("/", response_model=List[Order])
def list_orders(current_user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    if current_user.role == "admin":
        statement = select(Order)
    else:
        statement = select(Order).where(Order.user_id == current_user.id)
    
    orders = session.exec(statement).all()
    return orders

@router.patch("/{order_id}/status", response_model=Order)
def update_status(order_id: int, status: str, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")
    
    order = session.get(Order, order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    order.status = status
    session.add(order)
    session.commit()
    session.refresh(order)
    return order

@router.get("/{order_id}", response_model=Order)
def get_order(order_id: int, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    order = session.get(Order, order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    # Ensure user owns order or is admin
    if current_user.role != "admin" and order.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    return order
