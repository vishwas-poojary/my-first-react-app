import { useState } from "react";
import "./ProductCard.css";

function ProductCard({
  id,
  image,
  name,
  brand,
  price,
  originalPrice,
  discount,
  rating,
  bestseller,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
}) {
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAddToCart = () => {
    onAddToCart();
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1200);
  };

  return (
    <div className="product-card">
      {/* Discount badge */}
      {discount && <div className="discount-badge">-{discount}%</div>}

      {/* Product Image & Wishlist Button */}
      <div className="product-image">
        <img src={image} alt={name} />
        {/* Wishlist Button (Heart) */}
        <button
          className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist();
          }}
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-label="Wishlist"
        >
          {isWishlisted ? "❤️" : "🤍"}
        </button>
      </div>

      {/* Product Content */}
      <div className="product-content">
        {brand && <span className="product-brand">{brand}</span>}
        <h3 className="product-name">{name}</h3>

        {/* Rating */}
        <div className="product-rating">
          {"⭐".repeat(Math.floor(rating))}
          <span className="rating-value">({rating})</span>
        </div>

        {/* Bestseller Badge */}
        {bestseller && <span className="bestseller-badge">🏆 Bestseller</span>}

        {/* Price Section */}
        <div className="product-price">
          <span className="current-price">₹{price.toLocaleString()}</span>
          {originalPrice && (
            <span className="original-price">
              ₹{originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          className={`add-to-cart ${addedFeedback ? "added" : ""}`}
          onClick={handleAddToCart}
        >
          {addedFeedback ? "✓ Added!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
