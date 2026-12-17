
import React, { useState } from "react";
import { ShoppingCart, Search, Trash2, Plus, Minus } from "lucide-react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 4500,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 6500,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 3,
    name: "Running Shoes",
    price: 5500,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 4,
    name: "Backpack",
    price: 3000,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
  },
  {
    id: 5,
    name: "Camera",
    price: 25000,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
  },
  {
    id: 6,
    name: "Sunglasses",
    price: 2000,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, amount) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + amount }
        : item
    ).filter(item => item.quantity > 0));
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || product.category === category)
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  return (
    <div>
      <nav className="navbar">
        <h2 className="logo">ShopZone</h2>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <Search size={20} />
        </div>

        <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
          <ShoppingCart />
          Cart ({cartCount})
        </button>
      </nav>

      <section className="hero">
        <div>
          <h1>Welcome to ShopZone</h1>
          <p>Discover amazing products at amazing prices.</p>
          <a href="#products" className="shop-btn">Shop Now</a>
        </div>
      </section>

      <section className="products-section" id="products">
        <h2>Our Products</h2>

        <div className="categories">
          {["All", "Electronics", "Fashion"].map(cat => (
            <button
              key={cat}
              className={category === cat ? "active" : ""}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map(product => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="category">{product.category}</p>
                <h3 className="price">
                  Rs. {product.price.toLocaleString("en-PK")}
                </h3>

                <button onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && <p>No products found.</p>}
      </section>

      {/* {showCart && (
        <div className="cart-overlay">
          <div className="cart-panel">
            <div className="cart-header">
              <h2>Shopping Cart</h2>
              <button onClick={() => setShowCart(false)}>✕</button>
            </div>

            {cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-details">
                    <h4>{item.name}</h4>
                    <p>Rs. {item.price.toLocaleString("en-PK")}</p>

                    <div className="quantity">
                      <button onClick={() => updateQuantity(item.id, -1)}>
                        <Minus size={15} />
                      </button>

                      {item.quantity}

                      <button onClick={() => updateQuantity(item.id, 1)}>
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => setCart(cart.filter(p => p.id !== item.id))}
                  >
                    <Trash2 />
                  </button>
                </div>
              ))
            )}

            <div className="cart-total">
              <h3>Total: Rs. {total.toLocaleString("en-PK")}</h3>
              <button
                disabled={cart.length === 0}
                onClick={() => alert("Checkout feature coming soon!")}
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      )} */}
      
{/* Shopping Cart */}

{showCart && (
  <div className="cart-overlay">
    <div className="cart-panel">

      <div className="cart-header">
        <h2>🛒 My Shopping Cart ({cartCount})</h2>

        <button onClick={() => setShowCart(false)}>
          ✕
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>🛒</h2>
          <h3>Your Cart is Empty!</h3>
          <p>Add some products to your cart.</p>
          <button onClick={() => setShowCart(false)}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-products">
            {cart.map(item => (
              <div className="cart-item" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="cart-details">
                  <h4>{item.name}</h4>

                  <p>
                    Rs. {item.price.toLocaleString("en-PK")}
                  </p>

                  <div className="quantity">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="delete-btn"
                  onClick={() =>
                    setCart(cart.filter(p => p.id !== item.id))
                  }
                >
                  🗑️
                </button>

              </div>
            ))}
          </div>

          <button
            className="clear-cart"
            onClick={() => setCart([])}
          >
            Clear All Cart
          </button>

          <div className="cart-summary">

            <div>
              <span>Subtotal</span>
              <span>Rs. {total.toLocaleString("en-PK")}</span>
            </div>

            <div>
              <span>Delivery Charges</span>
              <span>Rs. {total >= 5000 ? 0 : 200}</span>
            </div>

            <hr />

            <h3>
              Grand Total: Rs. {
                (total + (total >= 5000 ? 0 : 200))
                  .toLocaleString("en-PK")
              }
            </h3>

            <button
              className="checkout-btn"
              onClick={() => alert("Checkout coming soon!")}
            >
              Proceed to Checkout →
            </button>

          </div>
        </>
      )}

    </div>
  </div>
)}


      <footer>
        <h3>ShopZone</h3>
        <p>© 2026 ShopZone. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
