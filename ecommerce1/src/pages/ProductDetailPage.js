import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ProductDetail from "../components/ProductDetail/ProductDetail";
import { fetchProducts } from "../api/products";

const ProductDetailPage = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts().then((products) => {
      const product = products.find((p) => p.id === Number(productId));
      setProduct(product);
      setLoading(false);
    });
  }, [productId]);

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Product not found.</div>;

  return <ProductDetail product={product} />;
};

export default ProductDetailPage;
