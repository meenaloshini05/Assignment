import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product_list }) => {
  return (
    <div className="product-card">
      <img src={product_list.image} alt={product_list.title} />
      <h3>{product_list.title.substring(0, 50)}...</h3>
      <p className="price">${product_list.price}</p>
      <p className="description">
        {product_list.description.substring(0, 100)}...
      </p>
    </div>
  );
};

export default ProductCard;
