import React, { useState, useEffect } from "react";
import axios from "axios";

import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h1>Product Catalog</h1>
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="product-container">
          {products.map((product) => (
            <div key={product.id} className="product-card" >
              <div className="product-image">
                <img  src={product.image} alt={product.title} />
              </div>
              <h3 className="product-title">{product.title}</h3>
              <p className="price">Price: ${product.price}</p>
              <p className="description">
                {product.description.substring(0, 100)}...
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
