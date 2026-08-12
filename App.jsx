import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);

  // Fetch products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, []);

  // Categories
  const categories = [
    "All",
    "men's clothing",
    "women's clothing",
    "jewelery",
    "electronics",
  ];

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Open products page
  const openProducts = () => {
    setCurrentPage("products");
    setSelectedProduct(null);
    window.scrollTo(0, 0);
  };

  // Open product details
  const openProductDetails = (product) => {
    setSelectedProduct(product);
    setCurrentPage("details");
    window.scrollTo(0, 0);
  };

  // Add product to cart
  const addToCart = (product) => {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  };

  // Remove product from cart
  const removeFromCart = (productId) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== productId)
    );
  };

  // Change quantity
  const changeQuantity = (productId, amount) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Calculate cart total
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="app">

      {/* ================= HEADER ================= */}
      <header className="header">

        <div
          className="logo"
          onClick={() => {
            setCurrentPage("home");
            setSelectedProduct(null);
            window.scrollTo(0, 0);
          }}
        >
          <span>F</span>ashionHub
        </div>

        <nav className="navbar">
          <button
            className={currentPage === "home" ? "active" : ""}
            onClick={() => {
              setCurrentPage("home");
              setSelectedProduct(null);
              window.scrollTo(0, 0);
            }}
          >
            Home
          </button>

          <button
            className={currentPage === "products" ? "active" : ""}
            onClick={openProducts}
          >
            Products
          </button>

          <button
            className={currentPage === "cart" ? "active" : ""}
            onClick={() => {
              setCurrentPage("cart");
              setSelectedProduct(null);
              window.scrollTo(0, 0);
            }}
          >
            Cart
            {cart.length > 0 && (
              <span className="cart-count">{cart.length}</span>
            )}
          </button>

          <button
            className={currentPage === "about" ? "active" : ""}
            onClick={() => {
              setCurrentPage("about");
              setSelectedProduct(null);
              window.scrollTo(0, 0);
            }}
          >
            About
          </button>

          <button
            className={currentPage === "contact" ? "active" : ""}
            onClick={() => {
              setCurrentPage("contact");
              setSelectedProduct(null);
              window.scrollTo(0, 0);
            }}
          >
            Contact
          </button>
        </nav>

      </header>

      {/* ================= HOME ================= */}
      {currentPage === "home" && (
        <main>

          {/* Hero */}
          <section className="hero">

            <div className="hero-content">

              <p className="small-title">WELCOME TO FASHIONHUB</p>

              <h1>
                Discover Your
                <br />
                <span>Perfect Style</span>
              </h1>

              <p>
                Explore the latest fashion, clothing and accessories
                designed to make you look and feel amazing.
              </p>

              <button className="shop-button" onClick={openProducts}>
                Shop Now →
              </button>

            </div>

            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=900&q=80"
                alt="Fashion clothing"
              />
            </div>

          </section>

          {/* Categories */}
          <section className="category-section">

            <div className="category-header">

              <div>
                <p className="section-label">EXPLORE</p>
                <h2>Shop By Category</h2>
              </div>

              <div className="category-dropdown">

                <label>Categories</label>

                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    openProducts();
                  }}
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item === "All"
                        ? "All Products"
                        : item.charAt(0).toUpperCase() + item.slice(1)}
                    </option>
                  ))}
                </select>

              </div>

            </div>

            <div className="category-cards">

              <div
                className="category-card"
                onClick={() => {
                  setCategory("men's clothing");
                  openProducts();
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=600&q=80"
                  alt="Men's Fashion"
                />
                <div>
                  <h3>Men's Fashion</h3>
                  <p>Explore Collection →</p>
                </div>
              </div>

              <div
                className="category-card"
                onClick={() => {
                  setCategory("women's clothing");
                  openProducts();
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80"
                  alt="Women's Fashion"
                />
                <div>
                  <h3>Women's Fashion</h3>
                  <p>Explore Collection →</p>
                </div>
              </div>

              <div
                className="category-card"
                onClick={() => {
                  setCategory("jewelery");
                  openProducts();
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80"
                  alt="Jewellery"
                />
                <div>
                  <h3>Jewellery</h3>
                  <p>Explore Collection →</p>
                </div>
              </div>

            </div>

          </section>

          {/* Featured Products */}
          <section className="featured-section">

            <div className="section-heading">
              <p className="section-label">TRENDING NOW</p>
              <h2>Featured Products</h2>
              <p>
                Discover some of our most popular products.
              </p>
            </div>

            <div className="product-grid">

              {products.slice(0, 4).map((product) => (

                <div
                  className="product-card"
                  key={product.id}
                  onClick={() => openProductDetails(product)}
                >

                  <div className="product-image">

                    <img
                      src={product.image}
                      alt={product.title}
                    />

                  </div>

                  <div className="product-info">

                    <p className="product-category">
                      {product.category}
                    </p>

                    <h3>
                      {product.title.length > 45
                        ? product.title.substring(0, 45) + "..."
                        : product.title}
                    </h3>

                    <div className="product-bottom">

                      <span className="price">
                        ${product.price.toFixed(2)}
                      </span>

                      <span className="view">
                        View →
                      </span>

                    </div>

                  </div>

                </div>

              ))}

            </div>

            <button className="view-all" onClick={openProducts}>
              View All Products →
            </button>

          </section>

          {/* Why Choose Us */}
          <section className="features">

            <div className="feature">

              <div className="feature-icon">🚚</div>

              <h3>Fast Delivery</h3>

              <p>
                Quick and reliable delivery to your doorstep.
              </p>

            </div>

            <div className="feature">

              <div className="feature-icon">⭐</div>

              <h3>Quality Products</h3>

              <p>
                Carefully selected products for your style.
              </p>

            </div>

            <div className="feature">

              <div className="feature-icon">🔒</div>

              <h3>Secure Shopping</h3>

              <p>
                Your shopping experience is safe and secure.
              </p>

            </div>

            <div className="feature">

              <div className="feature-icon">💬</div>

              <h3>Customer Support</h3>

              <p>
                We are always here to help you.
              </p>

            </div>

          </section>

        </main>
      )}

      {/* ================= PRODUCTS ================= */}
      {currentPage === "products" && (

        <main className="page">

          <section className="page-header">

            <p className="section-label">OUR COLLECTION</p>

            <h1>Products</h1>

            <p>
              Explore our latest clothing and fashion collection.
            </p>

          </section>

          <div className="filters">

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === "All"
                    ? "All Categories"
                    : item.charAt(0).toUpperCase() + item.slice(1)}
                </option>
              ))}
            </select>

          </div>

          <div className="product-grid large-grid">

            {filteredProducts.map((product) => (

              <div
                className="product-card"
                key={product.id}
                onClick={() => openProductDetails(product)}
              >

                <div className="product-image">

                  <img
                    src={product.image}
                    alt={product.title}
                  />

                </div>

                <div className="product-info">

                  <p className="product-category">
                    {product.category}
                  </p>

                  <h3>
                    {product.title.length > 45
                      ? product.title.substring(0, 45) + "..."
                      : product.title}
                  </h3>

                  <div className="rating">
                    ⭐ {product.rating?.rate || "4.5"}
                  </div>

                  <div className="product-bottom">

                    <span className="price">
                      ${product.price.toFixed(2)}
                    </span>

                    <span className="view">
                      View Details →
                    </span>

                  </div>

                </div>

              </div>

            ))}

          </div>

          {filteredProducts.length === 0 && (
            <div className="no-products">
              <h2>No products found</h2>
              <p>Try another search or category.</p>
            </div>
          )}

        </main>
      )}

      {/* ================= PRODUCT DETAILS ================= */}
      {currentPage === "details" && selectedProduct && (

        <main className="details-page">

          <button
            className="back-button"
            onClick={openProducts}
          >
            ← Back to Products
          </button>

          <div className="details-container">

            <div className="details-image">

              <img
                src={selectedProduct.image}
                alt={selectedProduct.title}
              />

            </div>

            <div className="details-content">

              <p className="product-category">
                {selectedProduct.category}
              </p>

              <h1>{selectedProduct.title}</h1>

              <div className="details-rating">
                ⭐ {selectedProduct.rating?.rate || "4.5"}
                <span>
                  ({selectedProduct.rating?.count || 0} reviews)
                </span>
              </div>

              <h2 className="details-price">
                ${selectedProduct.price.toFixed(2)}
              </h2>

              <p className="description">
                {selectedProduct.description}
              </p>

              <div className="details-actions">

                <button
                  className="add-cart-button"
                  onClick={() => addToCart(selectedProduct)}
                >
                  Add to Cart
                </button>

                <button
                  className="buy-button"
                  onClick={() => {
                    addToCart(selectedProduct);
                    setCurrentPage("cart");
                  }}
                >
                  Buy Now
                </button>

              </div>

            </div>

          </div>

        </main>
      )}

      {/* ================= CART ================= */}
      {currentPage === "cart" && (

        <main className="page">

          <section className="page-header">

            <p className="section-label">YOUR SHOPPING BAG</p>

            <h1>Shopping Cart</h1>

          </section>

          {cart.length === 0 ? (

            <div className="empty-cart">

              <div className="empty-cart-icon">🛒</div>

              <h2>Your cart is empty</h2>

              <p>
                Add some products to your cart to see them here.
              </p>

              <button
                className="shop-button"
                onClick={openProducts}
              >
                Start Shopping
              </button>

            </div>

          ) : (

            <div className="cart-container">

              <div className="cart-items">

                {cart.map((item) => (

                  <div className="cart-item" key={item.id}>

                    <img
                      src={item.image}
                      alt={item.title}
                    />

                    <div className="cart-item-info">

                      <h3>{item.title}</h3>

                      <p>
                        ${item.price.toFixed(2)}
                      </p>

                      <div className="quantity">

                        <button
                          onClick={() =>
                            changeQuantity(item.id, -1)
                          }
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            changeQuantity(item.id, 1)
                          }
                        >
                          +
                        </button>

                      </div>

                    </div>

                    <div className="cart-item-right">

                      <strong>
                        $
                        {(item.price * item.quantity).toFixed(2)}
                      </strong>

                      <button
                        className="remove"
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                ))}

              </div>

              <div className="cart-summary">

                <h2>Order Summary</h2>

                <div className="summary-row">
                  <span>Items</span>
                  <span>{cart.length}</span>
                </div>

                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>

                <div className="summary-row">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>

                <hr />

                <div className="total-row">
                  <span>Total</span>
                  <strong>${cartTotal.toFixed(2)}</strong>
                </div>

                <button className="checkout-button">
                  Proceed to Checkout
                </button>

              </div>

            </div>

          )}

        </main>
      )}

      {/* ================= ABOUT ================= */}
      {currentPage === "about" && (

        <main className="page">

          <section className="page-header">

            <p className="section-label">OUR STORY</p>

            <h1>About FashionHub</h1>

            <p>
              Fashion that helps you express yourself.
            </p>

          </section>

          <section className="about-section">

            <div className="about-image">

              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80"
                alt="Fashion store"
              />

            </div>

            <div className="about-content">

              <h2>Style Meets Confidence</h2>

              <p>
                Welcome to FashionHub, your destination for
                modern clothing and fashion products.
              </p>

              <p>
                We believe fashion is more than just clothing.
                It is a way to express your personality,
                confidence and individuality.
              </p>

              <p>
                Our goal is to provide fashionable products
                while making online shopping simple and enjoyable.
              </p>

              <button
                className="shop-button"
                onClick={openProducts}
              >
                Explore Products →
              </button>

            </div>

          </section>

        </main>
      )}

      {/* ================= CONTACT ================= */}
      {currentPage === "contact" && (

        <main className="page">

          <section className="page-header">

            <p className="section-label">GET IN TOUCH</p>

            <h1>Contact Us</h1>

            <p>
              Have a question? We'd love to hear from you.
            </p>

          </section>

          <div className="contact-container">

            <div className="contact-info">

              <h2>Let's Talk</h2>

              <p>
                If you have questions about our products,
                orders or anything else, contact us.
              </p>

              <div className="contact-detail">
                📧
                <div>
                  <strong>Email</strong>
                  <p>support@fashionhub.com</p>
                </div>
              </div>

              <div className="contact-detail">
                📞
                <div>
                  <strong>Phone</strong>
                  <p>+91 98765 43210</p>
                </div>
              </div>

              <div className="contact-detail">
                📍
                <div>
                  <strong>Location</strong>
                  <p>India</p>
                </div>
              </div>

            </div>

            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you! Your message has been submitted.");
              }}
            >

              <input
                type="text"
                placeholder="Your Name"
                required
              />

              <input
                type="email"
                placeholder="Your Email"
                required
              />

              <input
                type="text"
                placeholder="Subject"
                required
              />

              <textarea
                placeholder="Your Message"
                rows="6"
                required
              ></textarea>

              <button type="submit">
                Send Message →
              </button>

            </form>

          </div>

        </main>
      )}

      {/* ================= FOOTER ================= */}
      <footer className="footer">

        <div className="footer-content">

          <div>
            <div className="footer-logo">
              <span>F</span>ashionHub
            </div>

            <p>
              Your destination for modern fashion
              and clothing.
            </p>
          </div>

          <div>

            <h3>Quick Links</h3>

            <button onClick={() => setCurrentPage("home")}>
              Home
            </button>

            <button onClick={openProducts}>
              Products
            </button>

            <button onClick={() => setCurrentPage("about")}>
              About
            </button>

            <button onClick={() => setCurrentPage("contact")}>
              Contact
            </button>

          </div>

          <div>

            <h3>Customer Service</h3>

            <p>Shipping Information</p>
            <p>Return Policy</p>
            <p>Privacy Policy</p>
            <p>Terms & Conditions</p>

          </div>

        </div>

        <div className="copyright">
          © 2026 FashionHub. All rights reserved.
        </div>

      </footer>

    </div>
  );
}

export default App;