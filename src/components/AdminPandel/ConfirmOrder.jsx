import DetailItem from "./DetaiIItem";

// Removed useState, added onDeleteSuccess prop
export const ConfirmOrder = ({ order, onBack, onDeleteSuccess }) => {
  const formattedDate = new Date(order.orderDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleDelete = (_id) => {
    const proceed = window.confirm(
      "Are you sure you want to assign this for delivery?"
    );
    if (proceed) {
      fetch(`http://localhost:3000/corders/${_id}`, {
        method: "DELETE",
      })
        .then((res) => {
          if (!res.ok) {
            throw new Error("Failed to delete the order from the server.");
          }
          return res.json();
        })
        .then((data) => {
          if (data.deletedCount > 0) {
            alert("Delivery assigned successfully!");

            // --- CALL THE PROP INSTEAD OF SETTING LOCAL STATE ---
            // This tells the parent component to update its list.
            onDeleteSuccess(_id);
          }
        })
        .catch((error) => {
          console.error("Error during deletion:", error);
          alert("There was a problem deleting the order.");
        });
    }
  };

  return (
    <div className="flex w-full max-w-3xl mx-auto flex-col overflow-hidden rounded-xl bg-white p-6 shadow-2xl">
      <div className="mb-4 flex justify-between items-center border-b pb-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            {order.productName}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Order Placed: {formattedDate}
          </p>
        </div>
        <button
          onClick={onBack}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          &larr; Back to All Orders
        </button>
      </div>

      <div className="grid flex-grow grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        <div className="space-y-4">
          <DetailItem label="Price" value={`$${order.price.toFixed(2)}`} />
          {order.storage && (
            <DetailItem label="Storage" value={`${order.storage} GB`} />
          )}
          <DetailItem label="Payment Method" value={order.paymentMethod} />
        </div>

        <div className="space-y-4">
          <DetailItem label="Customer Email" value={order.customerEmail} />
          <DetailItem label="Phone Number" value={order.phoneNumber} />
          <DetailItem label="Shipping Address" value={order.shippingAddress} />
        </div>
      </div>

      <div className="mt-6">
        <button
          onClick={() => {
            handleDelete(order._id);
          }}
          className="w-full transform rounded-lg bg-green-600 py-3 font-semibold text-white transition-transform duration-300 hover:-translate-y-1 hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300"
        >
          Confirm for Delivery
        </button>
      </div>
    </div>
  );
};

export default ConfirmOrder;
