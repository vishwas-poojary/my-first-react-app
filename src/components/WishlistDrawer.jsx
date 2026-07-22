import "./WishlistDrawer.css";

function WishlistDrawer({
  isOpen,
  wishlistItems,
  onClose,
  onRemoveFromWishlist,
  onAddToCart,
}) {
  return (
    <>
      {/* Overlay backdrop */}
      <div
        className={`wishlist-overlay ${isOpen ? "open" : ""}`}
        onClick={onClose}
      />

      {/* Drawer panel */}
      <div className={`wishlist-drawer ${isOpen ? "open" : ""}`}>
        {/* Header */}
        <div className="wishlist-header">
          <div className="wishlist-header-title">
            ❤️ Wishlist
            {wishlistItems.length > 0 && (
              <span className="wishlist-header-count">
                {wishlistItems.length}
              </span>
            )}
          </div>
          <button
            className="wishlist-close-btn"
            onClick={onClose}
            title="Close wishlist"
          >
            ✕
          </button>
        </div>

        {/* Wishlist Content */}
        {wishlistItems.length === 0 ? (
          <div className="wishlist-empty">
            <div className="wishlist-empty-icon">🤍</div>
            <h3>Your wishlist is empty</h3>
            <p>Save your favorite tech products by clicking the heart icon on any product!</p>
            <button className="start-shopping-btn" onClick={onClose}>
              Explore Products
            </button>
          </div>
        ) : (
          <div className="wishlist-items">
            {wishlistItems.map((item) => (
              <div className="wishlist-item" key={item.id}>
                {/* Thumbnail */}
                <div className="wishlist-item-image">
                  <img src={item.image} alt={item.name} />
                </div>

                {/* Details */}
                <div className="wishlist-item-details">
                  <span className="wishlist-item-brand">{item.brand}</span>
                  <span className="wishlist-item-name">{item.name}</span>
                  <span className="wishlist-item-price">
                    ₹{item.price.toLocaleString()}
                  </span>
                </div>

                {/* Actions */}
                <div className="wishlist-item-actions">
                  <button
                    className="wishlist-add-cart-btn"
                    onClick={() => {
                      onAddToCart(item);
                    }}
                  >
                    + Cart
                  </button>
                  <button
                    className="wishlist-remove-btn"
                    onClick={() => onRemoveFromWishlist(item.id)}
                    title="Remove from wishlist"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default WishlistDrawer;
