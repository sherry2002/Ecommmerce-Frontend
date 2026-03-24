import React from "react";
import { ShoppingCart } from "lucide-react";

const ProductCard = ({ product }) => {
  const user = null;

  const handleAddToCart = () => {
    if (!user) {
      return;
    } else {
      // Add to cart
    }
  };

  return (
    <div className="card h-100 border-0 shadow-sm">
      <div className="position-relative overflow-hidden rounded">
        <img
          src={product.image}
          alt="product"
          className="card-img-top"
          style={{ objectFit: "cover", height: "240px" }}
        />
        <div
          className="position-absolute top-0 start-0 end-0 bottom-0 bg-dark bg-opacity-25"
          style={{ zIndex: 1 }}
        ></div>
      </div>

      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate">{product.name}</h5>
        <p className="card-text text-success fw-bold fs-4 mb-3">${product.price}</p>
        <button
          className="btn btn-success d-flex align-items-center justify-content-center mt-auto"
          onClick={handleAddToCart}
        >
          <ShoppingCart size={22} className="me-2" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
