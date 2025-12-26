from sqlmodel import Session, select
from server.database import engine
from server.models import Product, Category, ProductSize

def seed_products():
    with Session(engine) as session:
        # Categories
        categories = ["Suits", "Shirts", "Blazers", "Accessories", "Shoes"]
        cat_objs = {}
        for c in categories:
            cat = session.exec(select(Category).where(Category.name == c)).first()
            if not cat:
                cat = Category(name=c)
                session.add(cat)
            cat_objs[c] = cat
        session.commit()
        for c in categories:
            session.refresh(cat_objs[c])

        # Dummy Products
        products_data = [
            {
                "name": "Classic Navy Suit",
                "price": 299.99,
                "description": "A timeless navy suit made from 100% fine wool. Perfect for business and formal occasions.",
                "category": "Suits",
                "image_url": "https://images.unsplash.com/photo-1594938298603-c8148c47e356?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                "sizes": {"S": 5, "M": 10, "L": 8, "XL": 2},
                "is_trending": True
            },
            {
                "name": "Charcoal Grey Slim Fit",
                "price": 320.00,
                "description": "Modern slim fit charcoal suit. Sharp, sleek, and sophisticated.",
                "category": "Suits",
                "image_url": "https://images.unsplash.com/photo-1593030761757-71bd90dbe3e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                "sizes": {"M": 5, "L": 5},
                "is_trending": True
            },
            {
                "name": "Oxford White Shirt",
                "price": 59.50,
                "description": "Crisp white oxford shirt, a wardrobe staple.",
                "category": "Shirts",
                "image_url": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                "sizes": {"S": 10, "M": 20, "L": 15},
                "is_trending": False
            },
            {
                "name": "Checkered Summer Blazer",
                "price": 149.99,
                "description": "Lightweight blazer for summer parties and casual fridays.",
                "category": "Blazers",
                "image_url": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                "sizes": {"M": 8, "L": 8, "XL": 4},
                "is_trending": True
            },
            {
                "name": "Silk Tie - Burgundy",
                "price": 35.00,
                "description": "100% Silk tie in deep burgundy.",
                "category": "Accessories",
                "image_url": "https://images.unsplash.com/photo-1589756823695-278bc354d0a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                "sizes": {"One Size": 50},
                "is_trending": False
            },
            {
                "name": "Leather Oxfords",
                "price": 180.00,
                "description": "Handcrafted leather oxford shoes.",
                "category": "Shoes",
                "image_url": "https://images.unsplash.com/photo-1533867617858-e7b97e060509?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                "sizes": {"8": 5, "9": 5, "10": 5},
                "is_trending": False,
                "offer_price": 150.00
            },
            {
                "name": "Tuxedo Standard",
                "price": 450.00,
                "description": "Classic black tuxedo for black-tie events.",
                "category": "Suits",
                "image_url": "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                "sizes": {"M": 2, "L": 2},
                "is_trending": True
            }
        ]

        for p_data in products_data:
            existing = session.exec(select(Product).where(Product.name == p_data["name"])).first()
            if not existing:
                cat = cat_objs.get(p_data["category"])
                product = Product(
                    name=p_data["name"],
                    description=p_data["description"],
                    price=p_data["price"],
                    image_url=p_data["image_url"],
                    category_id=cat.id if cat else None,
                    is_trending=p_data.get("is_trending", False),
                    offer_price=p_data.get("offer_price")
                )
                session.add(product)
                session.commit()
                session.refresh(product)
                
                # Sizes
                for size, qty in p_data["sizes"].items():
                    ps = ProductSize(product_id=product.id, size=size, quantity=qty)
                    session.add(ps)
                session.commit()
                print(f"Added {p_data['name']}")
            else:
                print(f"Skipped {p_data['name']} (exists)")

if __name__ == "__main__":
    seed_products()
