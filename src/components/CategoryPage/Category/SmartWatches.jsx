import { useLoaderData } from "react-router-dom";
import ProductCard from "../../ProductCard/ProductCard";

const SmartWatches = () => {
  const smartwatches = useLoaderData();
  return (
    <div className="min-h-screen bg-gray-100 p-4 font-sans sm:p-6 md:p-8">
      <h1 className="mb-8 text-center text-4xl font-bold text-gray-800">
        Smartwatches
      </h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {smartwatches.map((product) => (
          <ProductCard
            key={product._id}
            id={product._id}
            imageUrl={product.imageName}
            name={product.productName}
            price={product.price}
            storage={product.storage}
          />
        ))}
      </div>
    </div>
  );
};

export default SmartWatches;
