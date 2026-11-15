import React from "react";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function RecipeDetail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/afapi/recipe/recipes/${id}/`)
      .then((res) => res.json())
      .then((data) => {
        setRecipe(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error loading details:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p className="text-center mt-10"> loading Recipe </p>;
  }

  if (!recipe) {
    return <p className="text-center mt-10"> No data found</p>;
  }

  return (
    <section className="max-w-md mx-auto p-5">
      {recipe.image && (
        <img
          src={recipe.image}
          title={recipe.title}
          className="w-full h-64 object-cover rounded-xl mb-4"
        />
      )}

      <h1 className="text-2xl font-bold mb-2">{recipe.title} </h1>


      <div className="flex justify-between text-sm text-gray-600 mb-4 ">
        <span> {recipe.time_minutes} minutes </span>
        <span className="font-bold text-red-500">₵{recipe.price}</span>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold mb-2"> Ingredients</h3>
        <ul className="list-disc list-inside text-sm">
          {recipe.ingredients.map((ing) => (
            <li key={ing.id}> {ing.name} </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-semibold mb-2"> Tags </h3>
        <div className="flex gap-2 flex-wrap">
          {recipe.tags.map((tag) => (
            <span
              key={tag.id}
              className="px-3 py-1 text-xs bg-red-100 text-red-600 rounded-full"
            >
              {tag.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
