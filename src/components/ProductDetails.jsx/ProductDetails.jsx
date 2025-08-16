import React from "react";
import { Link } from "react-router-dom";

const ProductDetails = ({ product }) => {
  const {
    productName,
    category,
    price,
    tagline,
    imageName,
    description,
    storage,
    battery,
  } = product;

  const imageUrl =
    imageName === "none"
      ? `https://via.placeholder.com/400x300.png?text=${productName.replace(
          " ",
          "+"
        )}`
      : imageName;

  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl bg-white shadow-lg md:max-w-md">
      <div>
        <img
          className="h-64 w-full object-cover"
          src={imageUrl}
          alt={productName}
        />
      </div>
      <div className="p-5">
        <div className="text-center">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-500">
            {category}
          </p>
          <h2 className="mb-2 text-3xl font-bold text-gray-800">
            {productName}
          </h2>
          <p className="mb-4 text-sm text-gray-600">{tagline}</p>
          <p className="mb-6 text-3xl font-semibold text-blue-600">
            ${price ? price.toFixed(2) : "0.00"}
          </p>
        </div>

        <div className="my-4 border-t pt-4 text-left text-sm text-gray-600">
          <h3 className="mb-2 text-lg font-bold text-gray-800">
            Product Details
          </h3>
          <ul className="space-y-2">
            {storage && (
              <li>
                <strong>Storage:</strong> {storage}
              </li>
            )}
            {battery && (
              <li>
                <strong>Battery:</strong> {battery}
              </li>
            )}
            {description && (
              <li>
                <strong>Description:</strong> {description}
              </li>
            )}
          </ul>
        </div>

        <Link
          to="/product/checkout"
          state={{ product: product }}
          className="block w-full rounded-lg bg-blue-600 py-3 text-center font-semibold text-white ..."
        >
          Buy Now
        </Link>
      </div>
    </div>
  );
};

export default ProductDetails;
