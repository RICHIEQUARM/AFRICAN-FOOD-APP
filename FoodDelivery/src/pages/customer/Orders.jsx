import { useState, useEffect } from "react";
import React from "react";
import { useCart } from "../../context/CartContext";
import CartHistory from "./CartHistory";
import { Link } from "react-router";
import CheckoutForm from "./CheckoutForm";

export default function Orders() {
  const { addToCart } = useCart();
  const [selectedId, setSelectedId] = useState(null); // Track selected item
  const [quantities, setQuantities] = useState({}); // Track quantities for each item
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleCardClick = (id) => {
    // Toggle cart UI for the clicked item
    setSelectedId(selectedId === id ? null : id);
  };

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/foods/")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("failed to load ", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <p className="text-gray-800 font-black text-center"> Still loading</p>
    );
  }

  const increaseQty = (food) => {
    const currentQty = quantities[food.id] || 0;
    const updatedQty = currentQty + 1;

    setQuantities((prev) => ({ ...prev, [food.id]: updatedQty }));
    addToCart(food, updatedQty);
  };

  const decreaseQty = (food) => {
    const newQty = Math.max((quantities[food.id] || 0) - 1, 0);
    setQuantities((prev) => ({ ...prev, [food.id]: newQty }));
    addToCart(food, newQty);
  };

  return (
    <section className="py-16 px-4 lg:px-24 bg-white">
      <div className="flex flex-rol gap-10 items-center justify-center p-4">
        <h1 className="text-3xl bg-amber-100"> Check Your Cart history</h1>
        <Link
          to="/carthistory"
          className="w-3xs font-bold border-2 bg-lime-100 text-center text-3xl pt-2 pb-2 pr-4 pl-4 border-amber-200 rounded-2xl transition duration-200"
        >
          Cart
        </Link>
      </div>
      <h1 className="text-3xl font-bold text-center mb-5"> Add To Cart</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 border-2 border-gray-200 rounded-lg shadow-lg bg-yellow-50  px-6 py-10 ">
        {foods.map((food) => {
          const isSelected = selectedId === food.id;

          return (
            <div
              key={food.id}
              className={`bg-white rounded-lg shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-transform duration-300 p-4 flex flex-col items-center
            ${
              isSelected
                ? "bg-yellow-200 shadow-2xl"
                : "bg-white hover:shadow-xl"
            }`}
              onClick={() => handleCardClick(food.id)}
            >
              <div className="w-full h-40 relative flex-1 overflow-visible -pt-15 mt-0">
                {food.image && (
                  <img
                    src={food.image}
                    alt={food.name}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <h3 className="text-xl font-semibold mb-2">{food.name}</h3>
              <p className="text-gray-500 text-sm mb-2">{food.weights} grams</p>
              <p
                className={` text-gray-500 text-xl  text-bold mb-2 ${
                  isSelected ? "text-gray-500" : "text-yellow-400"
                }`}
              >
                ${food.price}
              </p>

              <button
                type="button"
                className="mt-2 bg-amber text-white px-2 py-4 rounded-full
                hover:bg-amber-600"
              >
                Add to Cart
              </button>

              {selectedId === food.id && (
                <div
                  className="flex items-center gap-4 mt-3 bg-gray-100 rounded-full px-4 py-2 shadow-inner"
                  onClick={(e) => e.stopPropagation()} // Prevent card toggle on control click
                >
                  <button
                    className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                    onClick={() => decreaseQty(food)}
                  >
                    −
                  </button>
                  <span className="text-lg font-medium">
                    {quantities[food.id] || 0}
                  </span>
                  <button
                    className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600"
                    onClick={() => increaseQty(food)}
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
