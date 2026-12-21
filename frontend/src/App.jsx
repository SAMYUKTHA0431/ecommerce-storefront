import { useState, useEffect } from "react";
import { ShoppingCart, Search, Plus, Minus, Trash2, Store } from "lucide-react";
import products from "./data/products";
import "./App.css";

function App() {
  const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem("shoppingCart");
  return savedCart ? JSON.parse(savedCart) : [];
});

useEffect(() => {
  localStorage.setItem("shoppingCart", JSON.stringify(cart));
}, [cart]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || product.category === category)
  );

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);

      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart(prev =>
      prev
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const checkout = () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const orderId = "ORD" + Date.now();

  alert(
    `Order placed successfully!\nOrder ID: ${orderId}\nTotal: ₹${total.toLocaleString("en-IN")}`
  );

  setCart([]);
};

  return (
    <div className="app">

      <header className="navbar">
        <div className="logo">
          <Store size={28} />
          <h2>ShopEase</h2>
        </div>

        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="cart-icon">
          <ShoppingCart size={25} />
          <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
        </div>
      </header>

      <section className="hero">
        <h1>Welcome to ShopEase</h1>
        <p>Discover amazing products at amazing prices.</p>
        <a href="#products">Shop Now</a>
      </section>

      <main className="container" id="products">

        <h2 className="section-title">Our Products</h2>

        <div className="categories">
          {categories.map(cat => (
            <button
              key={cat}
              className={category === cat ? "active" : ""}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div className="product-card" key={product.id}>
                <img src={product.image} alt={product.name} />

                <div className="product-info">
                  <small>{product.category}</small>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <h3 className="price">
                    ₹{product.price.toLocaleString("en-IN")}
                  </h3>

                  <button onClick={() => addToCart(product)}>
                    <ShoppingCart size={17} />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>

        <section className="cart-section">
          <h2>
            <ShoppingCart /> Shopping Cart
          </h2>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item.id}>
                <div>
                  <h4>{item.name}</h4>
                  <p>₹{item.price.toLocaleString("en-IN")}</p>
                </div>

                <div className="quantity">
                  <button onClick={() => updateQuantity(item.id, -1)}>
                    <Minus size={15} />
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => updateQuantity(item.id, 1)}>
                    <Plus size={15} />
                  </button>

                  <button onClick={() => removeItem(item.id)}>
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))
          )}

          <h3 className="total">
            Total: ₹{total.toLocaleString("en-IN")}
          </h3>

          <button className="checkout-btn" onClick={checkout}>
            Proceed to Checkout
          </button>
        </section>

      </main>

      <footer>
        <p>© 2026 ShopEase. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;