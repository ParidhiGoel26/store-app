import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const priceINR = (product.price * 83).toLocaleString("en-IN");

  return (
    <div className="card h-100 product-card colorful-card">
      
      {/* Badge */}
      <span className="badge bg-danger position-absolute m-2">
        🔥 Hot
      </span>

      <img
        src={product.image}
        alt={product.title}
        className="card-img-top p-3"
        style={{ height: "200px", objectFit: "contain" }}
      />

      <div className="card-body d-flex flex-column text-center">
        <h6 className="card-title">
          {product.title.substring(0, 45)}...
        </h6>

        {/* Price */}
        <p className="price-tag">
          ₹ {priceINR}
        </p>

        {/* Rating */}
        <p className="rating">
          ⭐ {product.rating.rate} ({product.rating.count})
        </p>

        {/* Button */}
        <button
          className="btn view-btn mt-auto"
          onClick={() => navigate(`/product/${product.id}`)}
        >
          View Details →
        </button>
      </div>
    </div>
  );
}

export default ProductCard;