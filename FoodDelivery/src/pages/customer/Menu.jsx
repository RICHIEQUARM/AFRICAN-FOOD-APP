import BackG from "../../assets/BackG.jpg";
import Special1 from "../../assets/Special1.jpeg";
import Special2 from "../../assets/Special2.jpeg";
import Special3 from "../../assets/Special3.jpeg";
import local4 from "../../assets/local4.jpeg";
import local5 from "../../assets/local5.jpeg";
import local6 from "../../assets/local6.jpeg";
import FriedRice from "../../assets/FriedRice.jpg";
import Plantain from "../../assets/Plantain.jpg";

export default function Menu() {
  const categories = [
    { id: 1, name: "Plain Rice", img: Special1, products: 14 },
    { id: 2, name: "Assorted Rice", img: Special2, products: 5 },
    { id: 3, name: "Jollof Rice", img: Special3, products: 19 },
    { id: 4, name: "Banku with Soup", img: local4, products: 6 },
    { id: 5, name: "Jollof Rice", img: local5, products: 10 },
    { id: 6, name: "Fufu with Soup", img: local6, products: 15 },
    { id: 7, name: "Fried Rice", img: FriedRice, products: 16 },
    { id: 8, name: "Planatin", img: Plantain, products: 17 },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="w-full h-[70vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url(${BackG})`,
        }}
      >
        <div className="bg-transparent bg-opacity-80 p-5">
          <h1 className="flex flex-col text-4xl md:text-3xl font-extrabold text-white -ml-10">
            <span className="border-4 w-65 text-center rounded-2xl border-white bg-white text-black mb-2 ">
              Discover Meals
            </span>
            Delicious Meals and Easy Ordering
          </h1>
          <p className="text-white mt-6 -ml-8 text-xl  font-arial ">
            Browse our menu and order fresh food anytime!
          </p>
          <button
            className="border-2 rounded-2xl px-3 py-1 -ml-10 mt-2 border-white text-white bg-black transition-all duration-300 ease-in-out cursor-pointer
      hover:scale-105"
          >
            <h3>Read More</h3>
          </button>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 px-4 lg:px-24 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">Our Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-lg shadow-lg hover:shadow-xl transition p-4 flex flex-col items-center"
            >
              <img
                src={cat.img}
                alt={cat.name}
                className="w-28 h-28 object-cover rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold">{cat.name}</h3>
              <p className="text-gray-500 text-sm">
                {cat.products} Restaurants Products
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
