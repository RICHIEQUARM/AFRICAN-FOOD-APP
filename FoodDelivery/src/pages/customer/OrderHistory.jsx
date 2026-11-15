import React from "react";
import Orders from "./Orders";
import { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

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
        setOrders(data);
      } catch (error) {
        console.error(error, "Error loading");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <p> Loading... </p>;

  return (
    <section className="p-6">
      <div>
        {orders.length > 0}
        <div className="mt-6">
          <h3 className="font-semibold">Recent Orders</h3>

          {orders.map((order) => (
            <p key={order.id}>
              <strong> Order for Name: {order.name}</strong>
              <strong> Payments {order.payment}</strong>
              <strong>
                {" "}
                Order made at{" "}
                {order.created_at
                  ? new Date(order.created_at).toLocaleString("en-Us", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })
                  : "Date"}
              </strong>
            </p>
          ))}
        </div>
        )
      </div>
    </section>
  );
}
