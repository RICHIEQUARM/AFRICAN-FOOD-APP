import { useState } from "react";
import PackageMan02 from "../../assets/PackageMan02.png";
import ImageSet from "./ImageSet";
import SpecialFoods from "./SpecialFoods";
import { NavLink } from "react-router";
import Special3 from '../../assets/Special3.jpeg';
import { useEffect } from 'react';
import { Link } from 'react-router';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [food, setFood] = useState([]);
  const [loading, setloading] = useState("true");


  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

 useEffect(() => {
  fetch("http://127.0.0.1:8000/api/foods/")
  .then((res) => res.json())
  .then((data) => {
    setFood(data);
    setloading(false);
  })
    .catch((err) => {    
      console.log('failed loading food', err);
      setloading(false);
    })
 }, [] ); 

 const filteredFood = searchTerm ? food.filter((item) => 
 item.name.toLowerCase().includes(searchTerm.toLocaleLowerCase())
 ) : [];
   
 if (loading) {
   return <p className='font-semibold text-center'>Loading food</p>;
 }

  return (
    <div className="bg-white dark:bg-gray-800 dark:text-white text-black min-h-screen  flex flex-col">
    
      <section className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between px-12  lg:px-10 py-8 gap-14">
        
        <div className=" flex-1 text-center lg:text-left ">

          <div className=' flex flex-col sm:flex-row gap-3 items-center justify-center lg:justify-start mb-6'>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-red-500 leading-tight">
              Don’t Starve <br />
              <span className="text-red-500">Just Order</span>
            </h1>

            <div className='relative shrink-0'>
            <img src={Special3} className='w-24 sm:w-28 h-24 sm:h-28 object-cover shadow-sm ring-1 ring-black/5 rounded-3xl'
            
            />
            </div>
          </div>
          <p className="text-black dark:text-white  mt-4 text-lg lg:mx-0 mx-auto max-w-md shadow-gray-950 transition">
            Get your favorite meals from top restaurants fresh, fast and right
            to your door.
          </p>
          <div className="mt-6 flex items-center justify-center lg:justify-start gap-4">
            <button className="px-6 py-2 rounded-full bg-red-400  font-medium hover:bg-red-600 transition inline-block">
              <li className="list-none">
                <NavLink
                  to="/checkout"
                  className={({ isActive }) =>
                    isActive
                      ? "font-semibold underline"
                      : "hover:text-red-300 transition"
                  }
                >
                  Order Now
                </NavLink>{" "}
              </li>
            </button>
            <button className="px-6 py-2 rounded-full border-2 border-gray-400 text-gray-600 dark:text-white  hover:text-gray-950 transition">
              Explore Menu
            </button>
          </div>
        </div>

        {/* Image */}
        <div className=" flex-1 flex justify-center w-full max-w-lg">
          <img
            src={PackageMan02}
            alt="Delicious food"
            className="w-full max-w-[550px] h-auto object-contain border-0 scale-100 bg-center bg-cover bg-transparent border-none shadow-none p-0 m-0 bg-[linear-gradient(rgba(255,255,255,0.5),rgba(255,255,255,0.5)), dark:bg-[linear-gradient(transparent,transparent) 
      "
          />
        </div>

        <div className="pt-20">
          <SpecialFoods />
        </div>
      
      </section>

      <section className="max-w-screen-7xl mx-auto px-4 lg:px-24 py-16 mt-8">
        {/* ImageSet Component */}
        <ImageSet />
      </section>

      {/* Search Section */}

      <section className="bg-gray-100  dark:bg-gray-800 dark:text-white py-10 px-6">
        
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            What are you craving today?
          </h2>
          <input
            type="text"
            placeholder="Search for food..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full px-4 py-2 rounded-full border-2 border-gray-200 dark:border-gray-700 dark:text-white focus:outline-none focus:border-red-400 text-gray-800"
          />
          
          {searchTerm && (
            <p className="mt-2 text-gray-600 dark:text-gray-black">
              Showing results for:{" "}
              <span className="font-semibold">{searchTerm}</span>
            </p>
          )}
        </div>
          
         <div className='max-w-5xl mx-auto mt-6 grid grid-cols-2 md:grid-cols-4 gap-4'>
        {filteredFood.map((item) => (
         <Link to={`/foods/${item.id}`} key={item.id} >  
        <div key={item.id} className='bg-white border-gray-200 dark:border-gray-700 dark:text-black  rounded-xl p-4 shadow-sm'>
        <img 
         src={item.image}
         alt={item.name}
         className="w-full h-48 object-cover rounded-t-xl"
        />
        <div className='p-4'>
          <h3 className='text-xl font-semibold'>{item.name}</h3>
          <Link to={'/checkout'} >
          <h3 className='px-2 py-2 mt-4 hover:bg-gray-100 border-2 border-red- dark:text-white rounded-full text-center text-md text-black '> Add to Cart</h3>
          </Link>
        </div>
        </div>
        </Link>
        ) 
      )} 
       </div>
     
      </section>
    </div>
  );
}
