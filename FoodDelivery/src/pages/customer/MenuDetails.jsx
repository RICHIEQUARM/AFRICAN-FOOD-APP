import React from "react";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function MenuDetails() {
  const [foods, setFoods] = useState(null);
  const { id } = useParams();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/foods/${id}/`)
      .then((res) => res.json())
      .then((data) => {
        setFoods(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error loading Menu", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p className="font-semibold text-center"> No data found </p>;
  }

  if (!foods) {
    return <p className="font-semibold text-center"> Loading Foods</p>;
  }

  {
    return (
      <section className="max-w-md mx-auto p-5">
        {foods.image && (
          <img
            src={foods.image}
            alt={foods.title}
            className="w-full h-64 object-fill  rounded-xl mb-4"
          />
        )}

        <h1 className="text-2xl font-bold mb-2">{foods.title}</h1>

        <div className="flex justify-between text-sm text-gray-600 mb-4">
          <span className="font-semibold text-center text-red-300">
            {foods.price}
          </span>
        </div>

        <div className="mb-5">
          <span className="font-semibold mb-2"> Description</span>
          <ul className="ist-disc list-inside text-sm">
            <li> {foods.description} </li>
          </ul>
        </div>

        <div>
          <span className="font-semibold text-gray-600">{foods.category}</span>
        </div>
      </section>
    );
  }
}
