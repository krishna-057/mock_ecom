import React from "react";
import "./Cart.css";

function Cart({ items, total, onRemove, onUpdateQuantity, onGoToCheckout }) {
  if (items.length === 0) {
    return (
      <div className="cart-container">
        <h2>Your Cart</h2>
        <div className="cart-empty">
          <p>Your cart is empty</p>
          <p>Add some products to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      <div className="cart-items">
        {items.map((item) => (
          <div key={item.cart_id} className="cart-item">
            <div className="cart-item-details">
              <h3>{item.name}</h3>
              <p className="cart-item-price">${item.price.toFixed(2)} each</p>
            </div>

            <div className="cart-item-quantity">
              <label>Quantity:</label>
              <div className="quantity-controls">
                <button
                  className="qty-btn"
                  onClick={() => {
                    if (item.quantity > 1) {
                      onUpdateQuantity(item.cart_id, item.quantity - 1);
                    }
                  }}
                  disabled={item.quantity <= 1}
                >
                  -
                </button>

                <span className="qty-display">{item.quantity}</span>

                <button
                  className="qty-btn"
                  onClick={() =>
                    onUpdateQuantity(item.cart_id, item.quantity + 1)
                  }
                >
                  +
                </button>
              </div>
            </div>

            <div className="cart-item-subtotal">
              <p>Subtotal:</p>
              <p className="subtotal-amount">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>

            <button
              className="btn-remove"
              onClick={() => onRemove(item.cart_id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Total Items:</span>
          <span>{items.reduce((sum, item) => sum + item.quantity, 0)}</span>
        </div>
        <div className="summary-row total">
          <span>Total Price:</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <button className="btn-checkout" onClick={onGoToCheckout}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
