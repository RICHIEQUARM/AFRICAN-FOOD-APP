import React from "react";
import Orders from "./Orders";
import CartHistory from "./CartHistory";
import { useCart } from "../../context/CartContext";
import { getAuth } from "firebase/auth";
import { useNavigate } from "react-router";

export default function HandleOrders({ order, oncancelled }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleCancelOrder = async () => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (order.status != "pending") {
      alert(`You cannot cancel order now ${order.status}`);
    }

    try {
      const token = await user.getIdToken();
      const response = await fetch(
        `http://127.0.0.1:8000/api/orders/${order.id}/cancel/`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        throw new Error("Error with Cancel Endpoint");
      }

      console.log(order);
      alert("Order cancelled");
      oncancelled(order.id);
    } catch (error) {
      console.error("Cancel failed", error);
    }
  };

  const handleReorder = () => {
    if (Array.isArray(order.items)) {
      order.items.forEach((item) => {
        addToCart(item.food, item.quantity);
      });
      alert("Items added to cart");
      navigate("/CheckoutForm");
    }
  };

  return (
    <div className="flex gap-2">
      {order.status === "pending" && (
        <button
          onClick={handleCancelOrder}
          className="px-3 py-1 text-sm bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
        >
          Cancel
        </button>
      )}

      <button
        onClick={handleReorder}
        className="px-3 py-1 text-sm bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200"
      >
        Reorder
      </button>
    </div>
  );
}
