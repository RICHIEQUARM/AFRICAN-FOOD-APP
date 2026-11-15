import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router";

export default function ImageSet() {
  const [foods, setFoods] = useState([]);
  const [loading, setloading] = useState(false);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/foods/")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data);
        setloading(false);
      })
      .catch((err) => {
        console.log("failed to loading", err);
        setloading(false);
      });
  }, []);

  if (loading) {
    return <p className="font-semibold text-center"> loading Menu </p>;
  }

  return (
    <section className="bg-white dark:bg-gray-800 dark:text-white py-16 px-6 lg:px-24">
      <h2 className="text-3xl font-bold  text-center mb-10">
        🍕 Our Delicious Choices
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {foods.map((food) => (
          <Link to={`/foods/${food.id}`} key={food.id}>
            <div
              key={food.id}
              className="bg-gray-50 rounded-xl shadow hover:shadow-lg  hover:scale-105 hover:-translate-y-1 transition-transform duration-300"
            >
              <img
                src={food.image}
                alt={food.name}
                className="w-full h-48 object-cover rounded-t-xl"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold ">{food.name}</h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
