import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";

function App() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [currentView, setCurrentView] = useState("products");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get("/api/products");
      if (response.data.success) {
        setProducts(response.data.products);
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products. Make sure backend is running!");
      setLoading(false);
    }
  };

  const fetchCart = async () => {
    try {
      const response = await axios.get("/api/cart");
      if (response.data.success) {
        setCartItems(response.data.items);
        setCartTotal(response.data.total);
      }
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  const addToCart = async (productId) => {
    try {
      const response = await axios.post("/api/cart", {
        productId: productId,
        quantity: 1,
      });

      if (response.data.success) {
        await fetchCart();
        alert("Item added to cart!");
      }
    } catch (err) {
      console.error("Error adding to cart:", err);
      alert("Failed to add item to cart");
    }
  };

  const removeFromCart = async (cartId) => {
    try {
      const response = await axios.delete(`/api/cart/${cartId}`);

      if (response.data.success) {
        await fetchCart();
      }
    } catch (err) {
      console.error("Error removing from cart:", err);
      alert("Failed to remove item");
    }
  };

  const updateQuantity = async (cartId, newQuantity) => {
    try {
      const response = await axios.put(`/api/cart/${cartId}`, {
        quantity: newQuantity,
      });

      if (response.data.success) {
        await fetchCart();
      }
    } catch (err) {
      console.error("Error updating quantity:", err);
      alert("Failed to update quantity");
    }
  };

  const handleCheckout = async (customerInfo) => {
    try {
      const response = await axios.post("/api/checkout", {
        name: customerInfo.name,
        email: customerInfo.email,
        cartItems: cartItems,
      });

      if (response.data.success) {
        setCartItems([]);
        setCartTotal(0);
        return response.data.receipt;
      }
    } catch (err) {
      console.error("Error during checkout:", err);
      throw new Error("Checkout failed. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading products...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Mock E-Com Cart</h1>
        <div className="cart-badge">
          Cart: {cartItems.length} items (${cartTotal.toFixed(2)})
        </div>
      </header>

      <nav className="app-nav">
        <button
          className={currentView === "products" ? "active" : ""}
          onClick={() => setCurrentView("products")}
        >
          Products
        </button>
        <button
          className={currentView === "cart" ? "active" : ""}
          onClick={() => setCurrentView("cart")}
        >
          Cart ({cartItems.length})
        </button>
        <button
          className={currentView === "checkout" ? "active" : ""}
          onClick={() => setCurrentView("checkout")}
          disabled={cartItems.length === 0}
        >
          Checkout
        </button>
      </nav>

      <main className="app-content">
        {currentView === "products" && (
          <Products products={products} onAddToCart={addToCart} />
        )}

        {currentView === "cart" && (
          <Cart
            items={cartItems}
            total={cartTotal}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
            onGoToCheckout={() => setCurrentView("checkout")}
          />
        )}

        {currentView === "checkout" && (
          <Checkout
            cartItems={cartItems}
            total={cartTotal}
            onCheckout={handleCheckout}
            onBackToCart={() => setCurrentView("cart")}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Mock E-Com Cart - Krishna Sharma</p>
      </footer>
    </div>
  );
}

export default App;
