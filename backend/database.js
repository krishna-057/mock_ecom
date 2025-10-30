const Product = require("./models/Product");
const Cart = require("./models/Cart");

async function seedProducts() {
  try {
    const count = await Product.countDocuments();

    if (count === 0) {
      console.log("📦 Seeding initial products...");

      const products = [
        { productId: 1, name: "Wireless Headphones", price: 79.99 },
        { productId: 2, name: "Smart Watch", price: 199.99 },
        { productId: 3, name: "Laptop Stand", price: 49.99 },
        { productId: 4, name: "USB-C Cable", price: 12.99 },
        { productId: 5, name: "Mechanical Keyboard", price: 129.99 },
        { productId: 6, name: "Wireless Mouse", price: 39.99 },
        { productId: 7, name: "Phone Case", price: 19.99 },
        { productId: 8, name: "Bluetooth Speaker", price: 59.99 },
      ];

      await Product.insertMany(products);
      console.log("✅ Products seeded successfully!");
    } else {
      console.log("✅ Products already exist in database");
    }
  } catch (error) {
    console.error("❌ Error seeding products:", error.message);
  }
}

async function getAllProducts() {
  try {
    const products = await Product.find().sort({ productId: 1 });
    return products.map((p) => ({
      id: p.productId,
      name: p.name,
      price: p.price,
    }));
  } catch (error) {
    console.error("Error getting products:", error);
    throw error;
  }
}

async function getProductById(id) {
  try {
    const product = await Product.findOne({ productId: parseInt(id) });
    if (!product) return null;

    return {
      id: product.productId,
      name: product.name,
      price: product.price,
    };
  } catch (error) {
    console.error("Error getting product:", error);
    throw error;
  }
}

async function getAllCartItems() {
  try {
    const cartItems = await Cart.find();

    const itemsWithDetails = await Promise.all(
      cartItems.map(async (item) => {
        const product = await Product.findOne({ productId: item.productId });

        return {
          cart_id: item._id.toString(),
          quantity: item.quantity,
          id: product.productId,
          name: product.name,
          price: product.price,
        };
      })
    );

    return itemsWithDetails;
  } catch (error) {
    console.error("Error getting cart items:", error);
    throw error;
  }
}

async function addToCart(productId, quantity) {
  try {
    const existingItem = await Cart.findOne({ productId: parseInt(productId) });

    if (existingItem) {
      existingItem.quantity += quantity;
      await existingItem.save();
    } else {
      await Cart.create({
        productId: parseInt(productId),
        quantity: quantity,
      });
    }

    return true;
  } catch (error) {
    console.error("Error adding to cart:", error);
    throw error;
  }
}

async function removeFromCart(cartId) {
  try {
    const result = await Cart.findByIdAndDelete(cartId);
    return result !== null;
  } catch (error) {
    console.error("Error removing from cart:", error);
    throw error;
  }
}

async function updateCartQuantity(cartId, quantity) {
  try {
    const result = await Cart.findByIdAndUpdate(
      cartId,
      { quantity: quantity },
      { new: true }
    );
    return result !== null;
  } catch (error) {
    console.error("Error updating quantity:", error);
    throw error;
  }
}

async function clearCart() {
  try {
    await Cart.deleteMany({});
    return true;
  } catch (error) {
    console.error("Error clearing cart:", error);
    throw error;
  }
}

module.exports = {
  seedProducts,
  getAllProducts,
  getProductById,
  getAllCartItems,
  addToCart,
  removeFromCart,
  updateCartQuantity,
  clearCart,
};
