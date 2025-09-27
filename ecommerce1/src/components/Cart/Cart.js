import React from "react";
import { observer } from "mobx-react";
import { CartContext } from "../../contexts/CartContext";
import "./Cart.css";
const Cart = observer(() => (
  <CartContext.Consumer>
    {(cartStore) => (
      <div style={{ padding: "16px" }}>
        <h1>My Cart</h1>
        <ul>
          {cartStore.cart.map((product, idx) => (
            <li key={idx}>
              <img
                src={product.image}
                alt={product.title}
                style={{ height: "40px" }}
              />
              {product.title} - ${product.price}
            </li>
          ))}
        </ul>
        <p>
          <b>Total:</b> ${cartStore.totalPrice}
        </p>
        <p>
          <b>Items:</b> {cartStore.cartCount}
        </p>
      </div>
    )}
  </CartContext.Consumer>
));

export default Cart;
