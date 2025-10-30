# 🛍️ Mock E-Commerce Shopping Cart

A full-stack shopping cart application built for Vibe Commerce screening. This project demonstrates basic e-commerce functionality including product browsing, cart management, and mock checkout process.

## 📋 Project Overview

This is a simple e-commerce cart system with:

- **Backend**: Node.js + Express + JSON File Storage
- **Frontend**: React
- **Database**: Simple JSON file (data.json - no installation needed!)

## ✨ Features

### Backend API Endpoints

- `GET /api/products` - Get all products (8 mock items)
- `GET /api/cart` - Get cart contents and total
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update item quantity
- `DELETE /api/cart/:id` - Remove item from cart
- `POST /api/checkout` - Process checkout and get receipt

### Frontend Features

- **Products Page**: Grid display of all products with "Add to Cart" buttons
- **Cart Page**: View cart items, update quantities, remove items, see total
- **Checkout Page**: Enter customer info (name/email) and complete mock order
- **Receipt Modal**: Shows order confirmation with order ID and timestamp
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

This installs:

- `express` - Web server framework
- `cors` - Allows frontend to communicate with backend
- `body-parser` - Parses JSON requests
- `nodemon` - Auto-restarts server when code changes (dev only)

**Note**: We use simple JSON file storage (data.json) instead of a real database - perfect for beginners! No compilation required.

### Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
```

This installs:

- `react` - UI framework
- `react-dom` - React rendering library
- `react-scripts` - Build tools for React
- `axios` - HTTP client for API calls

## 🏃 Running the Application

You need to run BOTH backend and frontend simultaneously in separate terminal windows.

### Option 1: Use the Convenience Scripts (Windows)

**Easy way for beginners!**

1. Double-click `START_BACKEND.bat` - Opens backend server
2. Double-click `START_FRONTEND.bat` - Opens frontend app

Keep both windows open!

### Option 2: Manual Start

### Terminal 1: Start Backend Server

```bash
cd backend
npm start
```

Server will run on: `http://localhost:5000`

You should see:

```
✅ Data file already exists!
🚀 Server running on http://localhost:5000
📦 Products available at http://localhost:5000/api/products
```

(First time running it will say "Data file created with sample products!")

### Terminal 2: Start Frontend React App

```bash
cd frontend
npm start
```

App will run on: `http://localhost:3000`

Your browser should automatically open to `http://localhost:3000`

## 🎯 How to Use

1. **Browse Products**: You'll see 8 products on the main page
2. **Add to Cart**: Click "Add to Cart" on any product
3. **View Cart**: Click "Cart" in navigation to see your items
4. **Update Quantity**: Use +/- buttons to change quantities
5. **Remove Items**: Click "Remove" to delete items from cart
6. **Checkout**: Click "Proceed to Checkout"
7. **Enter Info**: Fill in name and email (no real payment needed)
8. **Complete Order**: Click "Complete Order" to see receipt
9. **Done**: Cart is cleared, order is saved in database

## 📁 Project Structure

```
mock/
├── backend/                 # Backend API server
│   ├── server.js           # Main server file with all API routes
│   ├── database.js         # JSON file storage functions
│   ├── package.json        # Backend dependencies
│   └── data.json           # JSON data file (created automatically)
│
├── frontend/               # React frontend app
│   ├── public/
│   │   └── index.html     # Main HTML file
│   ├── src/
│   │   ├── App.js         # Main React component (manager)
│   │   ├── App.css        # App layout styling
│   │   ├── index.js       # React entry point
│   │   ├── index.css      # Global styling
│   │   └── components/    # React components
│   │       ├── Products.js      # Product grid display
│   │       ├── Products.css
│   │       ├── Cart.js          # Cart view with quantity controls
│   │       ├── Cart.css
│   │       ├── Checkout.js      # Checkout form and receipt
│   │       └── Checkout.css
│   └── package.json       # Frontend dependencies
│
└── README.md              # This file
```

## 🔧 File Explanations

### Backend Files

**server.js**

- The "brain" of the backend
- Creates Express server on port 5000
- Defines 6 API routes (products, cart operations, checkout)
- Handles all HTTP requests from frontend

**database.js**

- Manages JSON file storage (data.json)
- Provides functions to read/write: products, cart, orders
- Adds 8 sample products automatically on first run
- Exports simple functions for server.js to use (no SQL needed!)

### Frontend Files

**App.js**

- Main React component that manages everything
- Stores state (products, cart items, current page)
- Fetches data from backend APIs
- Decides which component to show (Products/Cart/Checkout)

**Products.js**

- Displays grid of all products
- Shows product image, name, description, price
- "Add to Cart" button on each product

**Cart.js**

- Shows list of items in cart
- Quantity controls (+/- buttons)
- Remove button for each item
- Displays total price
- "Proceed to Checkout" button

**Checkout.js**

- Two-column layout: Order summary + Customer form
- Form validation (name and email required)
- Submits order to backend
- Shows receipt modal after successful checkout

## 🧪 Testing the APIs Directly

You can test backend APIs using browser or Postman:

```bash
# Get all products
http://localhost:5000/api/products

# Get cart
http://localhost:5000/api/cart

# Check server health
http://localhost:5000/api/health
```

## 🎨 Design Choices

### Why JSON File Storage?

- Super simple - just reads/writes a JSON file
- No database installation or compilation needed
- Perfect for small projects and learning
- Data persists between server restarts
- Easy to understand for beginners (IQ=80 friendly!)

### Why Separate Backend/Frontend?

- Industry standard approach
- Backend can be reused for mobile apps
- Frontend can be hosted separately
- Better security (API keys stay on backend)

### Why These Libraries?

- **Express**: Most popular Node.js framework (simple to learn)
- **React**: Industry-standard frontend library
- **Axios**: Easier than fetch API for HTTP requests
- **JSON File**: Simplest storage method (no SQL, no compilation)

## 🐛 Troubleshooting

### Backend won't start

- Check if port 5000 is already in use
- Make sure you ran `npm install` in backend folder
- Try deleting `node_modules` and running `npm install` again

### Frontend won't start

- Check if port 3000 is already in use
- Make sure you ran `npm install` in frontend folder
- Make sure backend is running first

### "Failed to load products" error

- Make sure backend server is running on port 5000
- Check browser console for error messages
- Try restarting backend server

### Cart is empty after refresh

- This is normal - cart data persists in data.json file
- If you want fresh start, delete `backend/data.json` file and restart server

## 📝 Notes for Reviewers

### Code Style

- Written in "intern-friendly" style with lots of comments
- Simple, straightforward code (no fancy patterns)
- Each function does one thing
- Variable names are descriptive

### Error Handling

- Backend APIs return success/error status
- Frontend shows user-friendly error messages
- Form validation before submission
- Console logging for debugging

### Responsive Design

- CSS Grid for product layout
- Mobile-friendly breakpoints (@media queries)
- Touch-friendly button sizes
- Works on phones, tablets, desktops

## 🚫 What This Project Does NOT Have

- Real payment processing (it's mock checkout)
- User authentication/login
- Multiple user support (single shared cart)
- Product search or filters
- Order history page
- Admin panel
- Email notifications
- Unit tests

## 📄 License

MIT License - Free to use for learning and screening purposes

## 👤 Author

Built as a coding assignment for Vibe Commerce screening

---

**Note**: This is a simplified e-commerce system for demonstration purposes. Not suitable for production use without additional features like authentication, security, and real payment integration.
