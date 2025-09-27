import React, { Component } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { observer } from "mobx-react";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import { CartContext } from "./contexts/CartContext";
import { cartStore } from "./stores/CartStore";

class App extends Component {
  render() {
    return (
      <CartContext.Provider value={cartStore}>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:productId" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
          <footer
            style={{ padding: "10px", background: "#eee", textAlign: "center" }}
          >
            Cart Value: ${cartStore.totalPrice.toFixed(2)} | Items:{" "}
            {cartStore.cartCount}
          </footer>
        </Router>
      </CartContext.Provider>
    );
  }
}

export default observer(App);
