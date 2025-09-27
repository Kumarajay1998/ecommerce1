import React, { Component } from "react";
import { Link } from "react-router-dom";
import "./productGrid.css";

class ProductGrid extends Component {
  render() {
    const { products } = this.props;
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "10px",
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{
                height: "100px",
                width: "100%",
                objectFit: "contain",
                marginBottom: "8px",
              }}
            />
            <h3>{product.title}</h3>
            <p>${product.price}</p>
            <Link to={`/product/${product.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    );
  }
}

export default ProductGrid;
