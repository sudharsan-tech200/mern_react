import React from "react";
import "./Cards.css";

function Cards({ product, deleteProduct }) {
  return (
    <div className="product-card">

      <div className="card-image-container">
        <img
          src={product.image}
          alt={product.name}
          className="card-image"
        />
      </div>

      <div className="card-content">

        <span className="category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p className="description">
          {product.description}
        </p>

        <div className="card-bottom">

          <span className="price">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </span>

          <button
            className="delete-btn"
            onClick={() => deleteProduct(product.id)}
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default Cards;