
import { useState } from "react";
import "./Storefront.css";

const PRODUCTS = [
  {
    id: 1,
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: 85,
    image: "⌨️",
    description: "Tactile switches with customizable RGB backlight.",
  },
  {
    id: 2,
    name: "Wireless Noise-Canceling Headphones",
    category: "Audio",
    price: 140,
    image: "🎧",
    description: "30-hour battery life with deep bass and clear mic.",
  },
  {
    id: 3,
    name: "4K USB-C Hub",
    category: "Accessories",
    price: 45,
    image: "🔌",
    description: "7-in-1 adapter with HDMI, SD card reader, and 100W PD.",
  },
  {
    id: 4,
    name: "Ergonomic Laptop Stand",
    category: "Workspace",
    price: 35,
    image: "💻",
    description: "Adjustable aluminum stand for better posture.",
  },
  {
    id: 5,
    name: "Studio Condenser Mic",
    category: "Audio",
    price: 110,
    image: "🎙️",
    description: "Crisp vocal recording for streaming and meetings.",
  },
  {
    id: 6,
    name: "Minimalist Desk Mat",
    category: "Workspace",
    price: 25,
    image: "🖱️",
    description: "Water-resistant stitched desk pad for smooth tracking.",
  },
];

export default function Storefront() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const categories = ["All", "Accessories", "Audio", "Workspace"];

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const addToCart = (product) => {
    setOrderPlaced(false);
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleCheckout = () => {
    setCart([]);
    setOrderPlaced(true);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <section className="store-page">
      <div className="store-container">
        {/* Header & Cart Toggle */}
        <div className="store-top-bar">
          <div>
            <span className="section-badge">React State Project</span>
            <h1 className="section-title">Tech Storefront</h1>
          </div>

          <button
            type="button"
            className="cart-toggle-btn"
            onClick={() => setCartOpen(!cartOpen)}
          >
            🛒 Cart ({totalItems})
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="store-categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={selectedCategory === cat ? "active" : ""}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={`store-layout ${cartOpen ? "with-cart" : ""}`}>
          {/* Product Catalog */}
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article key={product.id} className="product-card">
                <div className="product-emoji">{product.image}</div>
                <span className="product-cat">{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <div className="product-bottom">
                  <span className="product-price">${product.price}</span>
                  <button
                    type="button"
                    className="add-cart-btn"
                    onClick={() => addToCart(product)}
                  >
                    + Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Shopping Cart Panel */}
          {cartOpen && (
            <aside className="cart-panel">
              <div className="cart-header">
                <h2>Your Cart</h2>
                <button
                  type="button"
                  className="close-cart"
                  onClick={() => setCartOpen(false)}
                >
                  ✕
                </button>
              </div>

              {orderPlaced && (
                <div className="order-success">
                  Order placed successfully! Thank you for shopping.
                </div>
              )}

              {cart.length > 0 ? (
                <>
                  <div className="cart-items">
                    {cart.map((item) => (
                      <div key={item.id} className="cart-item">
                        <div>
                          <h4>{item.name}</h4>
                          <span>
                            ${item.price} × {item.qty}
                          </span>
                        </div>
                        <div className="qty-controls">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                          >
                            −
                          </button>
                          <span>{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="cart-footer">
                    <div className="cart-total">
                      <span>Total:</span>
                      <strong>${totalPrice}</strong>
                    </div>
                    <button
                      type="button"
                      className="checkout-btn"
                      onClick={handleCheckout}
                    >
                      Checkout Now
                    </button>
                  </div>
                </>
              ) : (
                !orderPlaced && (
                  <p className="empty-cart">Your shopping cart is empty.</p>
                )
              )}
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
