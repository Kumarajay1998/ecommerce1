import React from "react";
import { Link } from "react-router-dom";
import { observer } from "mobx-react";
import { CartContext } from "../../contexts/CartContext";

const Navbar = observer(() => (
  <CartContext.Consumer>
    {(cartStore) => (
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "8px",
        }}
      >
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cartStore.cartCount})</Link>
      </nav>
    )}
  </CartContext.Consumer>
));

export default Navbar;
