import React, { useState } from "react";

const ShoppingCartIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 mr-2"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
    />
  </svg>
);

export default function AddProduct() {
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("Smartphones");
  const [price, setPrice] = useState("");

  const [tagline, setTagline] = useState("");
  const [storage, setStorage] = useState("128GB");
  const [battery, setBattery] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const productCategories = [
    "Smartphones",
    "Laptops",
    "Headphones",
    "Smartwatches",
    "Gaming",
    "T-shirts",
    "Jackets",
    "Sneakers",
    "Hoodies",
    "Accessories",
  ];

  const storageOptions = ["64GB", "128GB", "256GB", "512GB", "1TB"];

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImage(null);
      setImagePreview(null);
    }
  };

  const handleAddNow = (e) => {
    e.preventDefault();

    const product = {
      productName,
      category,
      price: price ? `$${price}` : "",
      tagline,
      storage,
      battery: battery ? `${battery} mAh` : "",
      imageName: image ? image.name : "None",
    };
    fetch("http://localhost:3000/products", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(product),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
      });
  };

  return (
    <div className="bg-slate-900 min-h-screen flex items-center justify-center font-sans p-4">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-2xl p-8 space-y-6 transform transition-transform duration-300">
        <h1 className="text-3xl font-bold text-center text-white">
          Add New Product
        </h1>

        <form onSubmit={handleAddNow} className="space-y-6">
          <div>
            <label
              htmlFor="productName"
              className="block mb-2 text-sm font-medium text-slate-300"
            >
              Product Name
            </label>
            <input
              type="text"
              id="productName"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
              placeholder="e.g., iPhone 15 Pro"
              required
            />
          </div>

          <div>
            <label
              htmlFor="tagline"
              className="block mb-2 text-sm font-medium text-slate-300"
            >
              Tagline
            </label>
            <input
              type="text"
              id="tagline"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
              placeholder="e.g., The ultimate pro camera system"
            />
          </div>

          <div>
            <label
              htmlFor="productCategory"
              className="block mb-2 text-sm font-medium text-slate-300"
            >
              Product Category
            </label>
            <select
              id="productCategory"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 appearance-none"
              style={{
                backgroundImage: `url('data:image/svg+xml;utf8,<svg fill="white" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M7 10l5 5 5-5z"/></svg>')`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 1rem center",
                backgroundSize: "1.5em 1.5em",
              }}
            >
              {productCategories.map((cat) => (
                <option key={cat} value={cat} className="bg-slate-800">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="storage"
              className="block mb-2 text-sm font-medium text-slate-300"
            >
              Storage
            </label>
            <select
              id="storage"
              value={storage}
              onChange={(e) => setStorage(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 appearance-none"
              style={{
                backgroundImage: `url('data:image/svg+xml;utf8,<svg fill="white" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M7 10l5 5 5-5z"/></svg>')`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 1rem center",
                backgroundSize: "1.5em 1.5em",
              }}
            >
              {storageOptions.map((option) => (
                <option key={option} value={option} className="bg-slate-800">
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="battery"
              className="block mb-2 text-sm font-medium text-slate-300"
            >
              Battery Capacity (mAh)
            </label>
            <input
              type="number"
              id="battery"
              value={battery}
              onChange={(e) => setBattery(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
              placeholder="e.g., 4352"
              min="0"
            />
          </div>

          <div>
            <label
              htmlFor="price"
              className="block mb-2 text-sm font-medium text-slate-300"
            >
              Price ($)
            </label>
            <input
              type="number"
              id="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
              placeholder="e.g., 999.99"
              min="0"
              step="0.01"
              required
            />
          </div>

          <div>
            <label
              htmlFor="image"
              className="block mb-2 text-sm font-medium text-slate-300"
            >
              Product Image
            </label>
            <input
              type="file"
              id="image"
              onChange={handleImageChange}
              accept="image/png, image/jpeg, image/webp"
              className="w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 transition"
            />
            <p className="mt-1 text-xs text-slate-500">
              PNG, JPG, or WEBP. Max size 2MB.
            </p>
          </div>

          {imagePreview && (
            <div className="mt-4 text-center">
              <img
                src={imagePreview}
                alt="Product Preview"
                className="max-h-40 mx-auto rounded-lg shadow-md"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50"
          >
            <ShoppingCartIcon />
            Add Now
          </button>
        </form>
      </div>
    </div>
  );
}
