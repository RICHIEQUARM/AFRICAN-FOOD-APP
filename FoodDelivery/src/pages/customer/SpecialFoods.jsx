import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function SpecialFoods() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/afapi/recipe/recipes/")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching recipes:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center">Loading dishes...</p>;
  }

  return (
    <section className="bg-white dark:bg-gray-800 dark:text-white  w-[350px] px-5 py-5 lg:px-10 -mt-5 h-screen -mr-10">
      <h2 className="text-lg font-extrabold text-center mb-5">
        Our Favorite Dishes
      </h2>

      <div className="grid grid-cols-1 gap-5 my-4 rounded-2xl">
        {foods.map((food) => (
          <Link to={`/recipes/${food.id}`} key={food.id}>
            <div
              className="flex w-[250px] h-[220px] gap-1 bg-white rounded-xl shadow-[0_8px_30px_-5px_rgba(239,68,68,0.5)]
                       hover:shadow-[0_12px_40px_-5px_rgba(239,68,68,0.7)]
                       hover:scale-105 hover:-translate-y-1 transition-transform duration-300
                       border border-red-100"
            >
              {/* IMAGE */}
              <div className="w-full h-40 relative flex-1 overflow-visible -pt-15 mt-0">
                {food.image && (
                  <img
                    src={food.image}
                    alt={food.title}
                    className="w-full h-full object-cover rounded-t-xl"
                  />
                )}

                {/* TEXT */}
                <div className="flex-1 p-2 flex flex-col justify-center">
                  <h3 className="text-lg font-semibold mb-1">{food.title}</h3>

                  <div className="flex justify-between text-xs text-gray-600">
                    <span>{food.time_minutes} Min</span>
                    <span className="font-bold text-red-500">
                      ₵{food.price}
                    </span>
                  </div>
                </div>

                <button className="absolute bottom-2 -right-1 translate-x-1/2 px-3 py-1 bg-red-500 text-white text-xs rounded-full shadow hover:bg-red-700 transition cursor-pointer">
                  Add
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
