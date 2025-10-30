import React from "react";
import "./Products.css";

function Products({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <div className="products-empty">
        <p>No products available</p>
      </div>
    );
  }

  return (
    <div className="products-container">
      <h2>Our Products</h2>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-price">${product.price.toFixed(2)}</p>

              <button
                className="btn-add-to-cart"
                onClick={() => onAddToCart(product.id)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
