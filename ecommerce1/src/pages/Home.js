import React, { Component } from "react";
import ProductGrid from "../components/ProductGrid/ProductGrid";
import { fetchProducts } from "../api/products";

class Home extends Component {
  state = { products: [], loading: true };

  async componentDidMount() {
    const products = await fetchProducts();
    this.setState({ products, loading: false });
  }

  render() {
    const { products, loading } = this.state;
    return loading ? (
      <div>Loading...</div>
    ) : (
      <div>
        <h1>Products</h1>
        <ProductGrid products={products} />
      </div>
    );
  }
}

export default Home;
