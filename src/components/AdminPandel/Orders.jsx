import { useState, useEffect } from "react";
import OrderCard from "./OrderCard";
import ConfirmOrder from "./ConfirmOrder";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("http://localhost:3000/corders");
        const data = await res.json();
        setOrders(data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleViewDetails = (id) => {
    setSelectedOrderId(id);
  };

  const handleBack = () => {
    setSelectedOrderId(null);
  };

  // --- NEW FUNCTION TO HANDLE DELETION ---
  // This function updates the state when a child component reports a success.
  const handleDeleteSuccess = (deletedOrderId) => {
    setOrders((prevOrders) =>
      prevOrders.filter((order) => order._id !== deletedOrderId)
    );
    // Go back to the list view after deletion
    setSelectedOrderId(null);
  };

  const selectedOrder = orders.find((order) => order._id === selectedOrderId);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg text-gray-600">
        Loading orders...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 font-sans sm:p-6 md:p-8">
      {selectedOrder ? (
        <ConfirmOrder
          order={selectedOrder}
          onBack={handleBack}
          // --- PASS THE NEW FUNCTION AS A PROP ---
          onDeleteSuccess={handleDeleteSuccess}
        />
      ) : (
        <>
          <h1 className="mb-8 text-center text-4xl font-bold text-gray-800">
            All Customer Orders
          </h1>
          {orders && orders.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {orders.map((order) => (
                <OrderCard
                  key={order._id}
                  order={order}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          ) : (
            <div className="text-center">
              <p className="text-lg text-gray-600">
                There are no orders to display.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Orders;
