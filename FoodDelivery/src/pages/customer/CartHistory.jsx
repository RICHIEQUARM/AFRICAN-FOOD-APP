import React from "react";
import Orders from "./Orders";
import { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import HandleOrders from "./HandleOrders";

export default function CartHistory() {
  const [loading, setLoading] = useState(true);
  const [showCancelled, setShowCancelled] = useState(false);

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const token = await user.getIdToken();

        const res = await fetch("http://127.0.0.1:8000/api/orders/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        console.log("Django Response:", data);

        const ordersArray = Array.isArray(data) ? data : (data.results ?? []);
        setOrders(ordersArray);
      } catch (error) {
        console.error(error, "Error loading");
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
    // const interval = setInterval(fetchOrders, 5000);
    // return () => clearInterval(interval);
  }, []);

  const visibleOrders = orders.filter(
    (order) => showCancelled || order.status !== "cancelled",
  );

  const handleOrderCancelled = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: "cancelled" } : o)),
    );
  };

  if (loading) return <p> Loading... </p>;

  return (
    <section className="py-10 px-6 max-w-3xl mx-auto">
      <div>
        <div className="flex justify-between py-5">
          <h1 className="text-2xl font-bold mb-4">Your Order History</h1>
          <button
            onClick={() => setShowCancelled(!showCancelled)}
            className=" flex bg-red-500 text-white px-3 py-3 rounded-lg font-bold items-center "
          >
            {setShowCancelled ? "HideShowCancelled" : " Show Cancelled"}
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64">
            <p className="text-gray-500 text-center text-xl">
              Your order history is empty.
            </p>
          </div>
        ) : (
          visibleOrders.map((order) => {
            const orderTotal = Array.isArray(order.items)
              ? order.items.reduce(
                  (sum, item) =>
                    sum + (Number(item.food?.price) || 0) * item.quantity,
                  0,
                )
              : 0;

            return (
              <div
                key={order.id}
                className="flex flex-col  p-4 mb-6 border-2  border-gray-200 rounded-xl bg-gray-50 shadow-sm overflow-hidden"
              >
                <div className="bg-amber-50 px-4 py-3 border-b flex justify-between items-center p-3">
                  <div>
                    <h2> Order #{order.id}</h2>
                    <p className="text-sm font-medium text-gray-400 mb-2 ">
                      {order.created_at
                        ? new Date(order.created_at).toLocaleDateString(
                            "en-GB",
                            {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            },
                          )
                        : ""}
                    </p>
                  </div>

                  <span
                    className={`text-sm px-3 py-1 rounded-full font-medium
                      ${
                        order.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : order.status === "preparing"
                            ? "bg-blue-100 text-blue-700"
                            : order.status === "delivered"
                              ? " bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                      }`}
                  >
                    {order.status ? order.status : "Unknown"}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  {Array.isArray(order.items) && order.items.length > 0 ? (
                    order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 py-2 border-b "
                      >
                        {item.food?.image ? (
                          <img
                            src={
                              item.food?.image.startsWith("http")
                                ? item.food?.image
                                : `http://127.0.0.1:8000${item.food?.image}`
                            }
                            alt={item.food?.name}
                            className="w-20 h-20 object-cover rounded-md border"
                          />
                        ) : (
                          <div className="w-20 h-20 bg-gray-200 rounded-md border flex items-center justify-center">
                            <span className="text-gray-400 text-xs">
                              No image
                            </span>
                          </div>
                        )}

                        <div className="flex-1">
                          <h3 className="text-lg font-semibold">
                            {item.food?.name}
                          </h3>
                          <p> Qty: {item.quantity}</p>
                        </div>

                        <p className="text-amber-600 font-bold">
                          $
                          {(
                            (Number(item.food?.price) || 0) * item.quantity
                          ).toFixed(2)}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-400 text-sm">
                      No items in this order.
                    </p>
                  )}
                </div>

                <div className="px-4 py-3 bg-gray-50 border-t flex justify-between items-center">
                  <p className="text-gray-500 text-sm">
                    {order.items?.length || 0} item(s)
                  </p>

                  <div className="px-4 py-3 border-t">
                    <HandleOrders
                      order={order}
                      oncancelled
                      {...handleOrderCancelled}
                    />
                  </div>

                  <p className="text-lg font-bold text-amber-600">
                    Total Paid: ${orderTotal.toFixed(2)}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
