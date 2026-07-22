import "./CartDrawer.css";

function CartDrawer({
  isOpen,
  cartItems,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) {
  // Calculate total price
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // Total item count
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      {/* Overlay backdrop */}
      <div
        className={`cart-overlay ${isOpen ? "open" : ""}`}
        onClick={onClose}
      />

      {/* Drawer panel */}
      <div className={`cart-drawer ${isOpen ? "open" : ""}`}>
        {/* Header */}
        <div className="cart-header">
          <div className="cart-header-title">
            🛒 Your Cart
            {cartCount > 0 && (
              <span className="cart-header-count">{cartCount}</span>
            )}
          </div>
          <button className="cart-close-btn" onClick={onClose} title="Close cart">
            ✕
          </button>
        </div>

        {/* Cart Content */}
        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added anything yet.</p>
            <button className="start-shopping-btn" onClick={onClose}>
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Items list */}
            <div className="cart-items">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  {/* Thumbnail */}
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  {/* Details */}
                  <div className="cart-item-details">
                    <span className="cart-item-name">{item.name}</span>
                    <span className="cart-item-unit-price">
                      ₹{item.price.toLocaleString()} each
                    </span>

                    <div className="cart-item-bottom">
                      {/* Quantity controls */}
                      <div className="quantity-controls">
                        <button
                          className="qty-btn"
                          onClick={() =>
                            onUpdateQuantity(item.id, item.quantity - 1)
                          }
                        >
                          −
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button
                          className="qty-btn"
                          onClick={() =>
                            onUpdateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>

                      {/* Subtotal */}
                      <span className="cart-item-subtotal">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </span>

                      {/* Remove */}
                      <button
                        className="cart-remove-btn"
                        onClick={() => onRemoveItem(item.id)}
                        title="Remove item"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="cart-footer">
              <div className="cart-total-row">
                <span className="cart-total-label">Total</span>
                <span className="cart-total-value">
                  ₹{cartTotal.toLocaleString()}
                </span>
              </div>
              <div className="cart-footer-buttons">
                <button className="checkout-btn">Proceed to Checkout →</button>
                <button className="clear-cart-btn" onClick={onClearCart}>
                  Clear Cart
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default CartDrawer;
