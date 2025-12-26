from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlmodel import Session, select
from server.database import get_session
from server.models import Product, ProductSize, Category, User
from server.auth import get_current_admin
from sqlalchemy.orm import selectinload
import shutil
import os

router = APIRouter(prefix="/products", tags=["Products"])

@router.get("/", response_model=List[Product])
def get_products(category: Optional[str] = None, session: Session = Depends(get_session)):
    query = select(Product).options(selectinload(Product.category), selectinload(Product.sizes))
    if category:
        query = query.join(Category).where(Category.name == category)
    products = session.exec(query).all()
    return products

@router.get("/{product_id}", response_model=Product)
def get_product(product_id: int, session: Session = Depends(get_session)):
    # Use statement to allow options
    statement = select(Product).where(Product.id == product_id).options(selectinload(Product.category), selectinload(Product.sizes))
    product = session.exec(statement).first()
    
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

@router.post("/", response_model=Product)
def create_product(
    name: str = Form(...),
    description: str = Form(...),
    price: float = Form(...),
    category_name: str = Form(...),
    sizes: str = Form(...), # Comma separated for simplicity like "S:10,M:5"
    image: UploadFile = File(...),
    is_trending: bool = Form(False),
    offer_price: Optional[float] = Form(None),
    stock_status: str = Form("In Stock"),
    admin: User = Depends(get_current_admin), # Security
    session: Session = Depends(get_session)
):
    # Handle Image Upload
    file_location = f"server/static/uploads/{image.filename}"
    with open(file_location, "wb") as buffer:
        shutil.copyfileobj(image.file, buffer)
    
    # Handle Category
    statement = select(Category).where(Category.name == category_name)
    existing_category = session.exec(statement).first()
    if not existing_category:
        existing_category = Category(name=category_name)
        session.add(existing_category)
        session.commit()
        session.refresh(existing_category)
    
    new_product = Product(
        name=name,
        description=description,
        price=price,
        image_url=f"/static/uploads/{image.filename}",
        category_id=existing_category.id,
        is_trending=is_trending,
        offer_price=offer_price,
        stock_status=stock_status
    )
    session.add(new_product)
    session.commit()
    session.refresh(new_product)
    
    # Handle Sizes "S:10,M:5"
    size_list = sizes.split(",")
    for s in size_list:
        parts = s.split(":")
        if len(parts) == 2:
            size_name = parts[0].strip()
            qty = int(parts[1].strip())
            new_size = ProductSize(size=size_name, quantity=qty, product_id=new_product.id)
            session.add(new_size)
    
    session.commit()
    session.refresh(new_product)
    # Refresh with relations for response
    # Actually 'refresh' might not load relations, but returning new_product usually works if we don't need them in the strict response if they are default None.
    # But since we use same response model, let's play safe.
    # The client might not expect category object in create response instantly, but it is better.
    return new_product

@router.put("/{product_id}", response_model=Product)
def update_product(
    product_id: int,
    name: str = Form(...),
    description: str = Form(...),
    price: float = Form(...),
    category_name: str = Form(...),
    sizes: str = Form(...),
    is_trending: bool = Form(False),
    offer_price: Optional[float] = Form(None),
    stock_status: str = Form("In Stock"),
    image: Optional[UploadFile] = File(None),
    admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    product = session.get(Product, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Update fields
    product.name = name
    product.description = description
    product.price = price
    product.is_trending = is_trending
    product.offer_price = offer_price
    product.stock_status = stock_status
    
    # Handle Image Update if provided
    if image:
        file_location = f"server/static/uploads/{image.filename}"
        with open(file_location, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)
        product.image_url = f"/static/uploads/{image.filename}"

    # Handle Category
    statement = select(Category).where(Category.name == category_name)
    existing_category = session.exec(statement).first()
    if not existing_category:
        existing_category = Category(name=category_name)
        session.add(existing_category)
        session.commit()
        session.refresh(existing_category)
    product.category_id = existing_category.id

    # Handle Sizes: Clear existing and add new (Simpler approach)
    # Get existing sizes
    existing_sizes = session.exec(select(ProductSize).where(ProductSize.product_id == product_id)).all()
    for s in existing_sizes:
        session.delete(s)
    
    # Add new sizes
    size_list = sizes.split(",")
    for s in size_list:
        parts = s.split(":")
        if len(parts) == 2:
            size_name = parts[0].strip()
            qty = int(parts[1].strip())
            new_size = ProductSize(size=size_name, quantity=qty, product_id=product.id)
            session.add(new_size)

    session.add(product)
    session.commit()
    session.refresh(product)
    return product

@router.delete("/{product_id}")
def delete_product(product_id: int, admin: User = Depends(get_current_admin), session: Session = Depends(get_session)):
    product = session.get(Product, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Delete sizes first (cascade should handle this usually, but let's be safe if sqlmodel/sqlalchemy relationship isn't set to cascade delete)
    sizes = session.exec(select(ProductSize).where(ProductSize.product_id == product_id)).all()
    for s in sizes:
        session.delete(s)
        
    session.delete(product)
    session.commit()
    return {"message": "Product deleted successfully"}
