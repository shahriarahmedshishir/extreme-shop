import { Link } from "react-router-dom";
import Smartphones from "../CategoryPage/Category/Smartphones";
const categories = [
  {
    id: 1,
    name: "Smartphones",
    imageUrl: "https://placehold.co/400x400/3498db/ffffff?text=Phones",
    href: "/category/smartphones",
  },
  {
    id: 2,
    name: "Laptops",
    imageUrl: "https://placehold.co/400x400/2ecc71/ffffff?text=Laptops",
    href: "/category/laptops",
  },
  {
    id: 3,
    name: "Headphones",
    imageUrl: "https://placehold.co/400x400/9b59b6/ffffff?text=Audio",
    href: "/category/headphones",
  },
  {
    id: 4,
    name: "Smartwatches",
    imageUrl: "https://placehold.co/400x400/f1c40f/ffffff?text=Watches",
    href: "/category/smartwatches",
  },
  {
    id: 5,
    name: "Gaming",
    imageUrl: "https://placehold.co/400x400/e74c3c/ffffff?text=Gaming",
    href: "/category/gaming",
  },
  {
    id: 6,
    name: "T-Shirts",
    imageUrl: "https://placehold.co/400x400/1abc9c/ffffff?text=T-Shirts",
    href: "/category/tshirts",
  },
  {
    id: 7,
    name: "Jackets",
    imageUrl: "https://placehold.co/400x400/34495e/ffffff?text=Jackets",
    href: "/category/jackets",
  },
  {
    id: 8,
    name: "Sneakers",
    imageUrl: "https://placehold.co/400x400/e67e22/ffffff?text=Sneakers",
    href: "/category/sneakers",
  },
  {
    id: 9,
    name: "Hoodies",
    imageUrl: "https://placehold.co/400x400/7f8c8d/ffffff?text=Hoodies",
    href: "/category/hoodies",
  },
  {
    id: 10,
    name: "Accessories",
    imageUrl: "https://placehold.co/400x400/95a5a6/ffffff?text=More",
    href: "/category/accessories",
  },
];

function CategoryGrid() {
  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-16">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-12 gap-x-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={category.href}
              className="group flex flex-col items-center text-center gap-4"
            >
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden shadow-lg border-4 border-white dark:border-gray-700 transform transition-all duration-300 ease-in-out group-hover:scale-110 group-hover:shadow-2xl">
                <img
                  src={category.imageUrl}
                  alt={`Logo for ${category.name}`}
                  className="object-cover w-full h-full"
                />
              </div>

              <h3 className="font-semibold text-base sm:text-lg text-gray-800 dark:text-gray-100 transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CategoryGrid;
