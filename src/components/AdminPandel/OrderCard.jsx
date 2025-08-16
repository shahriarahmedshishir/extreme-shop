export const OrderCard = ({ order, onViewDetails }) => {
  const formattedDate = new Date(order.orderDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="flex w-full flex-col overflow-hidden rounded-lg bg-white shadow-lg transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-2xl">
      <div className="flex flex-grow flex-col p-6">
        <div className="mb-4">
          <p className="text-xs text-gray-500">Order Placed: {formattedDate}</p>
          <h2 className="mt-1 truncate text-xl font-bold text-gray-800">
            {order.productName}
          </h2>
        </div>
        <div className="mb-4 flex items-baseline justify-between">
          <p className="text-2xl font-semibold text-indigo-600">
            ${order.price.toFixed(2)}
          </p>
          <p className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
            {order.paymentMethod}
          </p>
        </div>
        <div className="flex-grow"></div>
        <button
          onClick={() => onViewDetails(order._id)}
          className="mt-2 w-full transform rounded-lg bg-indigo-600 py-2 px-4 text-center font-bold text-white transition-all duration-300 ease-in-out hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default OrderCard;
