import ProductCard from "./ProductCard";

function ProductList({ products }) {
  return (
    <div className="container mt-4">
      <div className="row">
        {products.map(item => (
          <div key={item.id} className="col-md-4 col-sm-6 mb-4">
            <ProductCard product={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;