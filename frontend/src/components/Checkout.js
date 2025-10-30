import React, { useState } from "react";
import "./Checkout.css";

function Checkout({ cartItems, total, onCheckout, onBackToCart }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    setLoading(true);
    try {
      const receiptData = await onCheckout({ name, email });
      setReceipt(receiptData);
    } catch (err) {
      setError(err.message || "Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-container">
        <h2>Checkout</h2>
        <div className="checkout-empty">
          <p>Your cart is empty</p>
          <button className="btn-back" onClick={onBackToCart}>
            Back to Cart
          </button>
        </div>
      </div>
    );
  }

  if (receipt) {
    return (
      <div className="receipt-modal">
        <div className="receipt-content">
          <div className="receipt-header">
            <h2>✅ Order Confirmed!</h2>
            <p className="receipt-message">Thank you for your order!</p>
          </div>

          <div className="receipt-details">
            <div className="receipt-row">
              <span>Customer:</span>
              <span>{receipt.customerName}</span>
            </div>
            <div className="receipt-row">
              <span>Email:</span>
              <span>{receipt.customerEmail}</span>
            </div>
            <div className="receipt-row">
              <span>Date:</span>
              <span>{new Date(receipt.timestamp).toLocaleString()}</span>
            </div>
          </div>

          <div className="receipt-items">
            <h3>Order Items:</h3>
            {receipt.items.map((item, index) => (
              <div key={index} className="receipt-item">
                <span>
                  {item.name} x{item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="receipt-total">
            <span>Total Paid:</span>
            <span>${receipt.total.toFixed(2)}</span>
          </div>

          <button
            className="btn-continue"
            onClick={() => window.location.reload()}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      <div className="checkout-layout">
        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {cartItems.map((item) => (
              <div key={item.cart_id} className="summary-item">
                <span>
                  {item.name} x{item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <div className="checkout-form-container">
          <h3>Customer Information</h3>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                disabled={loading}
              />
            </div>

            <div className="payment-info">
              <p>💳 This is a mock checkout - no payment required</p>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn-back"
                onClick={onBackToCart}
                disabled={loading}
              >
                Back to Cart
              </button>

              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? "Processing..." : "Complete Order"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
