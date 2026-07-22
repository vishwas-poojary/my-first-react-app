function Navbar({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  darkMode,
  onToggleTheme,
}) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <a href="#" className="logo">
          🛒 TechStore
        </a>
      </div>
      <ul className="nav-links">
        <li>
          <a href="#">Products</a>
        </li>
        <li>
          <a href="#">Deals</a>
        </li>
        <li>
          <a href="#">Support</a>
        </li>
        <li>
          <a href="#">About</a>
        </li>
      </ul>
      <div className="nav-right">
        {/* Dark Mode / Light Mode Toggle Button */}
        <button
          className="theme-toggle-btn"
          onClick={onToggleTheme}
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle theme"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        {/* Wishlist with count — clickable to open drawer */}
        <span
          className="nav-icon wishlist-icon-btn"
          onClick={onOpenWishlist}
          title="Open wishlist"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onOpenWishlist();
          }}
        >
          ❤️{" "}
          {wishlistCount > 0 && (
            <span
              className={`badge badge-wishlist ${
                wishlistCount > 0 ? "badge-pop" : ""
              }`}
            >
              {wishlistCount}
            </span>
          )}
        </span>

        {/* Cart with count — clickable to open drawer */}
        <span
          className="nav-icon cart-icon-btn"
          onClick={onOpenCart}
          title="Open cart"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onOpenCart();
          }}
        >
          🛒{" "}
          {cartCount > 0 && (
            <span
              className={`badge badge-cart ${
                cartCount > 0 ? "badge-pop" : ""
              }`}
            >
              {cartCount}
            </span>
          )}
        </span>

        <button className="btn-signin">Sign In</button>
        <button className="btn-signup">Sign Up</button>
      </div>
    </nav>
  );
}

export default Navbar;
