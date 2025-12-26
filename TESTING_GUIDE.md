# Manual Testing Guide - Gentleman's Attire

Follow these steps to manually verify the e-commerce application.

## Prerequisites
- **Frontend Running**: `http://localhost:5173`
- **Backend Running**: `http://localhost:8000`

## 1. Admin Features (Product & Order Management)
1.  **Login**: Go to `/login` and sign in with `admin@example.com` / `password123`.
2.  **Dashboard**: Navigate to `/admin` (or click "ADMIN" in navbar).
3.  **Add Product**:
    -   Fill in Name, Price, Category (e.g., "Suits"), Description.
    -   Set Sizes as `S:5, M:0, L:10` (Note: M is 0 to test Out of Stock).
    -   Upload an image.
    -   Submit and ensure you see "Product Added" alert.
4.  **Manage Orders** (Tab):
    -   View list of orders (initially empty or populated if you tested).
    -   We will check back here after placing an order.

## 2. Customer Journey (Buying Flow)
1.  **Logout**: Click the Logout icon in the navbar.
2.  **Browse**:
    -   Go to Home `/`. Check if your new product is in "Trending" (if you checked it) or just Search for it in Shop `/shop`.
    -   Test the **Filters** in Shop page (click "Suits").
    -   Test **Search** input.
3.  **Product Detail**:
    -   Click on your new product.
    -   **Stock Check**: Try to select size "M" (Validation: Should be disabled/greyed out because stock is 0).
    -   Select size "S" or "L".
    -   Click "Add to Cart".
4.  **Cart**:
    -   Go to `/cart`.
    -   Verify item details and price.
    -   Increase quantity (validation: shouldn't exceed stock if we implemented that strict check, or just check simple +/-).
5.  **Checkout**:
    -   Click "Proceed to Checkout".
    -   **Login Validation**: If you are logged out, it should ask you to login. Login as a user (Register a new account `user@test.com` / `test123`).
    -   Fill Address Form.
    -   Select "COD" and "Place Order".
6.  **Receipt**:
    -   Verify you land on `/order/success/ID`.
    -   Check details and Total.

## 3. Order Verification
1.  **Admin Check**:
    -   Login as Admin again.
    -   Go to `/admin` -> "Manage Orders".
    -   Find the new order.
    -   Change Status to "Delivered".
2.  **User History**:
    -   Login as the User `user@test.com`.
    -   Go to Profile `/profile` (Click Name in Navbar).
    -   Verify the order status shows "Delivered".

## 4. Static Pages
-   Click Links in Footer: "Privacy Policy", "Terms & Conditions".
-   Click Navbar Links: "About", "Contact".
