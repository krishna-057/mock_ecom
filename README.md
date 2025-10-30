# 🛍️ Mock E-Commerce Shopping Cart

A full-stack shopping cart application built for Vibe Commerce screening. This project demonstrates basic e-commerce functionality including product browsing, cart management, and mock checkout process.

## 📋 Project Overview

This is a simple e-commerce cart system with:

- **Backend**: Node.js + Express + MongoDB Atlas
- **Frontend**: React
- **Database**: MongoDB Atlas (Cloud Database)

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
- **Receipt Modal**: Shows order confirmation with timestamp
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)
- MongoDB Atlas account (free tier)

### Step 1: Setup MongoDB Atlas

1. **Create MongoDB Atlas Account**:

   - Go to https://www.mongodb.com/cloud/atlas/register
   - Sign up for free (no credit card required)

2. **Create a Cluster**:

   - Click "Build a Database"
   - Choose FREE tier (M0)
   - Select a cloud provider and region
   - Click "Create Cluster" (takes 3-5 minutes)

3. **Create Database User**:

   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Username: `admin` (or your choice)
   - Password: Create a strong password (save it!)
   - User Privileges: "Atlas Admin"
   - Click "Add User"

4. **Whitelist IP Address**:

   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Get Connection String**:
   - Go to "Database" tab
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/`)

### Step 2: Configure Environment Variables

Create a `.env` file in the `backend` folder:

```bash
cd backend
```

Create a file named `.env` and add:

```
MONGODB_URI=mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
PORT=5000
```

**Important**: Replace `YOUR_PASSWORD` with your actual MongoDB password!

### Step 3: Install Backend Dependencies

```bash
npm install
```

This installs:

- `express` - Web server framework
- `cors` - Allows frontend to communicate with backend
- `body-parser` - Parses JSON requests
- `mongoose` - MongoDB object modeling
- `dotenv` - Environment variable management
- `nodemon` - Auto-restarts server when code changes (dev only)

### Step 4: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

This installs:

- `react` - UI framework
- `react-dom` - React rendering library
- `react-scripts` - Build tools for React
- `axios` - HTTP client for API calls

## 🏃 Running the Application

You need to run BOTH backend and frontend simultaneously in separate terminal windows.

### Terminal 1: Start Backend Server

```bash
cd backend
npm start
```

Server will run on: `http://localhost:5000`

You should see:

```
✅ MongoDB Connected Successfully!
 Database: ecommerce
📦 Seeding initial products...
✅ Products seeded successfully!
Server running on http://localhost:5000
Products available at http://localhost:5000/api/products
```

**Note**: If you see MongoDB connection error, double-check your `.env` file and MongoDB Atlas setup!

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
9. **Done**: Cart is cleared, receipt is displayed (mock checkout - no actual order saved)

## 📁 Project Structure

```
mock/
├── backend/                     # Backend API server
│   ├── config/
│   │   └── database.js         # MongoDB connection setup
│   ├── models/
│   │   ├── Product.js          # Product schema (Mongoose)
│   │   └── Cart.js             # Cart schema (Mongoose)
│   ├── server.js               # Main server file with all API routes
│   ├── database.js             # Database operations (CRUD functions)
│   ├── package.json            # Backend dependencies
│   ├── .env                    # Environment variables (create this!)
│   └── .gitignore              # Git ignore file
│
├── frontend/                   # React frontend app
│   ├── public/
│   │   └── index.html         # Main HTML file
│   ├── src/
│   │   ├── App.js             # Main React component (manager)
│   │   ├── App.css            # App layout styling
│   │   ├── index.js           # React entry point
│   │   ├── index.css          # Global styling
│   │   └── components/        # React components
│   │       ├── Products.js        # Product grid display
│   │       ├── Products.css
│   │       ├── Cart.js            # Cart view with quantity controls
│   │       ├── Cart.css
│   │       ├── Checkout.js        # Checkout form and receipt
│   │       └── Checkout.css
│   └── package.json           # Frontend dependencies
│
└── README.md                  # This file
```

## 🔧 File Explanations

### Backend Files

**server.js**

- The "brain" of the backend
- Creates Express server on port 5000
- Defines 7 API routes (products, cart operations, checkout, health)
- Handles all HTTP requests from frontend
- Connects to MongoDB Atlas on startup

**config/database.js**

- Manages MongoDB Atlas connection
- Uses Mongoose to connect to cloud database
- Loads connection string from `.env` file
- Shows helpful error messages if connection fails

**database.js**

- Provides CRUD functions for products and cart
- Seeds 8 sample products on first run
- Exports async functions for server.js to use
- Handles all database operations (read/write)

**models/Product.js**

- Mongoose schema for Product collection
- Defines structure: productId, name, price
- Sets up validation rules

**models/Cart.js**

- Mongoose schema for Cart collection
- Defines structure: productId, quantity
- Links to products by productId

### Frontend Files

**App.js**

- Main React component that manages everything
- Stores state (products, cart items, current page)
- Fetches data from backend APIs using Axios
- Decides which component to show (Products/Cart/Checkout)
- Handles all cart operations (add, remove, update)

**Products.js**

- Displays grid of all products
- Shows product name and price
- "Add to Cart" button on each product
- Responsive grid layout

**Cart.js**

- Shows list of items in cart
- Quantity controls (+/- buttons)
- Remove button for each item
- Displays subtotals and total price
- "Proceed to Checkout" button

**Checkout.js**

- Two-column layout: Order summary + Customer form
- Form validation (name and email required)
- Submits order to backend
- Shows receipt modal after successful checkout
- Displays receipt with customer info and items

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

### Why MongoDB Atlas?

- Cloud-based database (no local installation needed)
- Free tier available (perfect for learning and demos)
- Scalable and production-ready
- NoSQL database (flexible schema)
- Data persists even when server is offline
- Easy to set up and use with Mongoose

### Why Mongoose?

- Makes MongoDB operations simple and readable
- Built-in validation and schema enforcement
- Clean async/await syntax
- Industry-standard for Node.js + MongoDB

### Why Separate Backend/Frontend?

- Industry standard approach
- Backend can be reused for mobile apps
- Frontend can be hosted separately
- Better security (database credentials stay on backend)
- Each can scale independently

### Why These Libraries?

- **Express**: Most popular Node.js framework (simple to learn)
- **React**: Industry-standard frontend library
- **Axios**: Easier than fetch API for HTTP requests
- **MongoDB Atlas**: Cloud database (no local setup)

## 🐛 Troubleshooting

### MongoDB Connection Error

- **Check `.env` file**: Make sure `MONGODB_URI` is correct
- **Replace password**: Replace `<password>` with your actual MongoDB password
- **Remove special characters**: If your password has special chars, URL-encode them
- **Check IP whitelist**: Make sure you added your IP in MongoDB Atlas Network Access
- **Wait for cluster**: New clusters take 3-5 minutes to deploy

### Backend won't start

- Check if port 5000 is already in use
- Make sure you created `.env` file with MongoDB URI
- Make sure you ran `npm install` in backend folder
- Check MongoDB Atlas connection string is correct
- Try deleting `node_modules` and running `npm install` again

### Frontend won't start

- Check if port 3000 is already in use
- Make sure you ran `npm install` in frontend folder
- Make sure backend is running first

### "Failed to load products" error

- Make sure backend server is running on port 5000
- Check browser console for error messages
- Verify MongoDB connection is successful
- Check that products were seeded (should see "Products seeded" in backend console)
- Try restarting backend server

### Cart persists between sessions

- This is normal - cart data is stored in MongoDB Atlas
- Data persists even after server restarts
- To clear cart: Use the checkout flow or manually delete from MongoDB Atlas collections

## 📝 Notes for Reviewers

### Code Style

- Clean, production-ready code
- Simple, straightforward implementations
- Each function does one thing
- Descriptive variable names
- Async/await for database operations

### Database Design

- Two collections: `products` and `carts`
- Products are pre-seeded on first run
- Cart items reference products by productId
- Receipts are NOT saved (mock checkout per requirements)

### Error Handling

- Backend APIs return consistent success/error responses
- Frontend shows user-friendly error messages
- Form validation before submission
- MongoDB connection error handling
- 400/404/500 status codes for different errors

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
- Order history/persistence
- Admin panel
- Email notifications
- Unit tests
- Image uploads

## 📄 License

MIT License - Free to use for learning and screening purposes

## 👤 Author

Built by Krishna Sharma as a coding assignment for Vibe Commerce screening

---

## 🔐 Security Notes

- **`.env` file**: Never commit this file to Git (already in `.gitignore`)
- **MongoDB credentials**: Keep your database password secure
- **IP Whitelist**: For production, restrict to specific IPs instead of "Allow from Anywhere"
- **Environment variables**: Use different credentials for development and production

---

**Note**: This is a simplified e-commerce system for demonstration purposes. Not suitable for production use without additional features like authentication, proper security measures, rate limiting, and real payment integration.
