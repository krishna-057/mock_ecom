require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const connectDB = require("./config/database");
const db = require("./database");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

connectDB().then(() => {
  db.seedProducts();
});

app.get("/api/products", async (req, res) => {
  try {
    const products = await db.getAllProducts();

    res.json({
      success: true,
      products: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get products",
      error: error.message,
    });
  }
});

app.get("/api/cart", async (req, res) => {
  try {
    const cartItems = await db.getAllCartItems();

    let total = 0;
    cartItems.forEach((item) => {
      total += item.price * item.quantity;
    });

    total = Math.round(total * 100) / 100;

    res.json({
      success: true,
      items: cartItems,
      total: total,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get cart",
      error: error.message,
    });
  }
});

app.post("/api/cart", async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const qty = quantity || 1;

    const product = await db.getProductById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    await db.addToCart(productId, qty);

    res.json({
      success: true,
      message: "Item added to cart",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add to cart",
      error: error.message,
    });
  }
});

app.delete("/api/cart/:id", async (req, res) => {
  try {
    const cartId = req.params.id;

    const success = await db.removeFromCart(cartId);

    if (!success) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found",
      });
    }

    res.json({
      success: true,
      message: "Item removed from cart",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to remove item",
      error: error.message,
    });
  }
});

app.put("/api/cart/:id", async (req, res) => {
  try {
    const cartId = req.params.id;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1",
      });
    }

    const success = await db.updateCartQuantity(cartId, quantity);

    if (!success) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found",
      });
    }

    res.json({
      success: true,
      message: "Quantity updated",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update quantity",
      error: error.message,
    });
  }
});

app.post("/api/checkout", async (req, res) => {
  try {
    const { name, email, cartItems } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required",
      });
    }

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    let total = 0;
    cartItems.forEach((item) => {
      total += item.price * item.quantity;
    });
    total = Math.round(total * 100) / 100;

    await db.clearCart();

    const receipt = {
      customerName: name,
      customerEmail: email,
      items: cartItems,
      total: total,
      timestamp: new Date().toISOString(),
    };

    res.json({
      success: true,
      receipt: receipt,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Checkout failed",
      error: error.message,
    });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running!" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Products available at http://localhost:${PORT}/api/products`);
});
