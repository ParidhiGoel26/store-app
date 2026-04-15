import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <h3 className="text-center mt-4">Loading...</h3>;

  return (
    <div className="container mt-5">
      <button className="btn btn-outline-secondary mb-4" onClick={() => navigate("/")}>
        ⬅ Back
      </button>

      <div className="row align-items-center shadow p-4 rounded">
        <div className="col-md-5 text-center">
          <img
            src={product.image}
            className="img-fluid"
            style={{ maxHeight: "300px" }}
          />
        </div>

        <div className="col-md-7">
          <h2>{product.title}</h2>

          <p className="text-muted">{product.category}</p>

          <p>{product.description}</p>

          <h3 className="text-primary">${product.price}</h3>

          <p className="text-warning">
            ⭐ {product.rating.rate} ({product.rating.count} reviews)
          </p>

          <button className="btn btn-success mt-3">
            Add to Cart 🛒
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;