from sqlmodel import Session, select
from server.database import engine
from server.models import Order, OrderItem, Product, User
from datetime import datetime, timedelta
import json
import random

def seed_orders():
    with Session(engine) as session:
        # Get some products
        products = session.exec(select(Product)).all()
        if not products:
            print("No products found. Run seed_products.py first.")
            return

        # Get Admin User to attach orders to (or create a dummy user)
        user = session.exec(select(User)).first() # Just grab the first user (likely admin)
        
        # Create 5 dummy orders
        statuses = ["Pending", "Processing", "Delivered", "Cancelled"]
        
        print("Seeding Orders...")
        
        for i in range(5):
            # Pick random products for this order
            order_items_data = []
            num_items = random.randint(1, 3)
            selected_products = random.sample(products, num_items)
            
            total_amount = 0.0
            
            # Create Order first
            order = Order(
                user_id=user.id if user else None,
                address_json=json.dumps({
                    "full_name": "Test Customer " + str(i),
                    "street_address": f"{random.randint(100, 999)} Fashion Ave",
                    "city": "New York",
                    "state": "NY",
                    "zip_code": "10001",
                    "phone": "555-010" + str(i)
                }),
                total_amount=0, # Will update
                payment_method="COD",
                status=random.choice(statuses),
                created_at=datetime.utcnow() - timedelta(days=random.randint(1, 30))
            )
            session.add(order)
            session.commit()
            session.refresh(order)
            
            # Add Items
            for prod in selected_products:
                qty = random.randint(1, 2)
                # Pick a valid size if available, else just "M"
                size = "M"
                if prod.sizes:
                    size = prod.sizes[0].size
                
                price = prod.offer_price if prod.offer_price else prod.price
                
                item = OrderItem(
                    order_id=order.id,
                    product_id=prod.id,
                    size=size,
                    quantity=qty,
                    price_at_purchase=price
                )
                session.add(item)
                total_amount += price * qty
            
            order.total_amount = total_amount
            session.add(order)
            session.commit()
            print(f"Created Order #{order.id} - ${total_amount:.2f} - {order.status}")

if __name__ == "__main__":
    seed_orders()
