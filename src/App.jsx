import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";
import Footer from "./components/Footer";
import products from "./data";

function App() {
  // ---------- ALL STATES ----------
  // Cart state: array of products with quantity
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("techstore-cart");
    if (savedCart) {
      try {
        return JSON.parse(savedCart);
      } catch (error) {
        console.error("problem", error);
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("techstore-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Wishlist state: array of product IDs
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("techstore-wishlist");
    if (savedWishlist) {
      try {
        return JSON.parse(savedWishlist);
      } catch (error) {
        console.error("Problem", error);
        return [];
      }
    }
    return [];
  });
  useEffect(() => {
    localStorage.setItem("techstore-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Search term state
  const [searchTerm, setSearchTerm] = useState("");

  // Sorting state: 'default', 'low-to-high', 'high-to-low', 'rating', 'discount'
  const [sortOption, setSortOption] = useState("default");

  // Brand filter state
  const [selectedBrand, setSelectedBrand] = useState("all");

  // Cart drawer visibility
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Wishlist drawer visibility
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Dark Mode state (initialized from localStorage preference)
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  // ---------- THEME EFFECT ----------
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-theme");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  // ---------- UNIQUE BRANDS LIST (derived from data) ----------
  const brands = ["all", ...new Set(products.map((p) => p.brand))];

  // ---------- ADD TO CART FUNCTION ----------
  const addToCart = (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  // ---------- UPDATE QUANTITY FUNCTION ----------
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      setCartItems(cartItems.filter((item) => item.id !== productId));
    } else {
      setCartItems(
        cartItems.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item,
        ),
      );
    }
  };

  // ---------- REMOVE FROM CART ----------
  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  };

  // ---------- CLEAR CART ----------
  const clearCart = () => {
    setCartItems([]);
  };

  // ---------- TOGGLE WISHLIST FUNCTION ----------
  const toggleWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter((id) => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  // ---------- DERIVED STATE (Calculations) ----------
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // Wishlisted product objects
  const wishlistedProducts = products.filter((product) =>
    wishlist.includes(product.id),
  );

  // ---------- FILTERING & SORTING LOGIC ----------
  let filteredProducts = products;
  if (selectedBrand !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.brand === selectedBrand,
    );
  }

  if (searchTerm.trim() !== "") {
    const term = searchTerm.toLowerCase();
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term),
    );
  }

  if (sortOption === "low-to-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortOption === "high-to-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortOption === "rating") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.rating - a.rating,
    );
  } else if (sortOption === "discount") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.discount - a.discount,
    );
  }

  // ---------- RESET FILTERS ----------
  const resetFilters = () => {
    setSearchTerm("");
    setSortOption("default");
    setSelectedBrand("all");
  };

  const hasActiveFilters =
    searchTerm !== "" || sortOption !== "default" || selectedBrand !== "all";

  // ---------- JSX RENDER ----------
  return (
    <div className="app">
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        darkMode={darkMode}
        onToggleTheme={toggleDarkMode}
      />

      {/* Search & Filter Bar */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="🔍 Search by name or brand..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        {/* Brand Filter Dropdown */}
        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="brand-select"
        >
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand === "all" ? "All Brands" : brand}
            </option>
          ))}
        </select>

        {/* Sort Dropdown */}
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="sort-select"
        >
          <option value="default">Sort by: Default</option>
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="discount">Biggest Discount</option>
        </select>

        {/* Reset Filters Button */}
        {hasActiveFilters && (
          <button className="reset-filters-btn" onClick={resetFilters}>
            ✕ Reset
          </button>
        )}
      </div>

      <Hero />
      <Stats />

      {/* Products Section */}
      <section className="products-section">
        <h2 className="section-title">Best Sellers</h2>
        <p className="section-subtitle">Our most popular products</p>

        {/* Show count of filtered products */}
        <p className="product-count">
          Showing {filteredProducts.length} of {products.length} products
          {selectedBrand !== "all" && (
            <span className="active-filter-tag">{selectedBrand}</span>
          )}
          {searchTerm && (
            <span className="active-filter-tag">"{searchTerm}"</span>
          )}
        </p>

        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                image={product.image}
                name={product.name}
                brand={product.brand}
                price={product.price}
                originalPrice={product.originalPrice}
                discount={product.discount}
                rating={product.rating}
                bestseller={product.bestseller}
                isWishlisted={wishlist.includes(product.id)}
                onAddToCart={() => addToCart(product)}
                onToggleWishlist={() => toggleWishlist(product.id)}
              />
            ))
          ) : (
            <div className="no-products">
              <p>😕 No products found matching your filters.</p>
              <button className="reset-filters-btn" onClick={resetFilters}>
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Cart Summary (Fixed Bottom Bar) — clickable to open drawer */}
      <div className="cart-summary" onClick={() => setIsCartOpen(true)}>
        <span>🛒 Cart: {cartCount} items</span>
        <span>Total: ₹{cartTotal.toLocaleString()}</span>
        <span className="cart-summary-cta">View Cart →</span>
      </div>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        cartItems={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        wishlistItems={wishlistedProducts}
        onClose={() => setIsWishlistOpen(false)}
        onRemoveFromWishlist={toggleWishlist}
        onAddToCart={addToCart}
      />

      <Footer />
    </div>
  );
}

export default App;
