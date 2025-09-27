import React from "react";
import { observer } from "mobx-react";
import { CartContext } from "../../contexts/CartContext";
import "./ProductDetail.css";

const ProductDetail = observer(({ product }) => (
  <CartContext.Consumer>
    {(cartStore) => (
      <div className="product-detail">
        <img src={product.image} alt={product.title} />
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p>
          <b>${product.price}</b>
        </p>
        <button onClick={() => cartStore.addToCart(product)}>
          Add to Cart
        </button>
      </div>
    )}
  </CartContext.Consumer>
));

export default ProductDetail;
