import "./ProductCard.css";

function ProductCard({
  image,
  name,
  price,
  originalPrice,
  discount,
  rating,
  bestseller,
  key,
}) {
  return (
    <div className="product-card" key={key}>
      {/* Discount badge (shown only if discount exists) */}
      {discount && <div className="discount-badge">-{discount}%</div>}

      {/* Product image */}
      <div className="product-image">
        <img src={image} alt={name} />
      </div>

      {/* Product details */}
      <div className="product-content">
        <h3 className="product-name">{name}</h3>

        {/* Rating (hardcoded stars for demo) */}
        <div className="product-rating">
          {"⭐".repeat(Math.floor(rating))}
          <span className="rating-value">({rating})</span>
        </div>

        {/* Bestseller badge (conditional) */}
        {bestseller && <span className="bestseller-badge">🏆 Bestseller</span>}

        <div className="product-price">
          <span className="current-price">₹{price.toLocaleString()}</span>
          {originalPrice && (
            <span className="original-price">
              ₹{originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <button className="add-to-cart">Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
