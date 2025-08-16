import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ id, imageUrl, name, price, storage }) {
  return (
    <div className="flex w-full max-w-xs flex-col overflow-hidden rounded-lg bg-white shadow-lg transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-2xl">
      <div className="relative">
        <img
          className="h-48 w-full object-cover"
          src={imageUrl}
          alt={`Image of ${name}`}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://placehold.co/600x400/cccccc/ffffff?text=Image+Not+Found";
          }}
        />
      </div>
      <div className="flex flex-grow flex-col p-4">
        <h2 className="mb-2 truncate text-lg font-bold text-gray-800">
          {name}
        </h2>
        <div className="mb-4 flex items-center justify-between text-gray-700">
          <p className="text-md font-semibold text-indigo-600">${price}</p>
          {storage && (
            <p className="rounded-full bg-gray-200 px-2 py-1 text-xs text-gray-800">
              {storage}
            </p>
          )}
        </div>
        <div className="flex-grow"></div>
        <Link
          to={`/product/${id}`}
          className="mt-2 w-full transform rounded-lg bg-indigo-600 py-2 px-3 text-center text-sm font-bold text-white transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300"
        >
          Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
