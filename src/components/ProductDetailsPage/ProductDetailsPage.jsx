import React from "react";
import { useLoaderData } from "react-router-dom";
import ProductDetails from "../ProductDetails.jsx/ProductDetails";

const ProductDetailsPage = () => {
  const productData = useLoaderData();

  if (!productData) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Product not found.</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <ProductDetails product={productData} />
    </div>
  );
};

export default ProductDetailsPage;
