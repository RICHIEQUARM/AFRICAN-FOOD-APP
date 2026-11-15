import { NavLink } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { login, logout } from "../../login";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { auth } from "../../services/firebase";
import { useTheme } from "../../hooks/useTheme";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [isopen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const { setValue } = useForm();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);

      if (firebaseUser) {
        setValue("name", firebaseUser.displayName || "");
        setValue("email", firebaseUser.email || "");
      }
    }); 

    return () => unsubscribe();
  }, [setValue]);

  return (
    <nav className="bg-fuchsia-50 dark:bg-gray-900 dark:text-white text-black shadow-sm">
      <div className="w-full mx-auto px-4  flex justify-between items-center py-4">
        
        <div className="text-2xl font-bold text-green-600 dark:text-green-400">
          <NavLink to="/" className="hover:opacity-80 tracking-wide">
            🍽️ FoodZone
          </NavLink>
        </div>

          {/*Happens on Mid or larger Screens and default display on Mid and larger screen */}
          <ul className='hidden md:flex items-center space-x-6 font-medium ' >  
            <li>           
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold underline"
                  : "hover:text-red-300 transition"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/menu"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold underline"
                  : "hover:text-red-300 transition"
              }
            >
              Menu
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/checkout"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold underline"
                  : "hover:text-red-300 transition"
              }
            >
              Checkout
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/track-order"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold underline"
                  : "hover:text-red-300 transition"
              }
            >
              Track Order
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold underline"
                  : "hover:text-red-300 transition"
              }
            >
              About Us
            </NavLink>
          </li>
        </ul>                                  
         
         {/* Hamburger button(hidden on medium screens and larger)*/}
         <button
         onClick={() => setIsOpen(!isopen)}
         className='md:hidden focus:outline-none p-1'
         aria-label='Toggle Navigation Menu'
         >
              <svg className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                    {isopen ? (

                    <path strokeLinecap="round" strokeLinejoin='round' strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    
                    ) : (
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d ="M4 6h16M4 18h16"  />
                    )}
              </svg>
         </button>
         

        {/*mobile Dropdown menu : happens on mobile view */}   
          {isopen && (
            <ul className="md:hidden mt-4 flex flex-col font-medium space-y-2 pb-3 border-t pt-3 px-4">
              <li>
                <NavLink
                  to="/"
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "font-semibold underline"
                      : "hover:text-red-300 transition"
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/menu"
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "font-semibold underline"
                      : "hover:text-red-300 transition"
                  }
                >
                  Menu
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/checkout"
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "font-semibold underline"
                      : "hover:text-red-300 transition"
                  }
                >
                  Checkout
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/track-order"
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "font-semibold underline"
                      : "hover:text-red-300 transition"
                  }
                >
                  Track Order
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "font-semibold underline"
                      : "hover:text-red-300 transition"
                  }
                >
                  About Us
                </NavLink>
              </li>
            </ul>
          )
        }

        <div className="flex items-center space-x-4">
          {/* Theme Toggle Placeholder */}
          <button
            className="p-2 bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            title="Toggle Theme"
            onClick={toggleTheme}
          >
            {theme === "dark" ? "🌙" : "☀️"}
          </button>

          {/* Login Button */}
          <div className=" mx-auto bg-white dark:bg-gray-800  p-2  pb-1 dark:text-white rounded-lg shadow-lg ">
            {/* User Login */}
            <div className="flex justify-between mb-2">
              {user ? (
                <div className="flex items-center gap-3">
                  <img
                    src={user.photoURL}
                    alt="avatar"
                    className="w-10 h-10 rounded-full"
                  />
                  <span>{user.displayName || user.email}</span>
                  <button onClick={logout} className="ml-3 text-red-500">
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={login}
                  className="px-2 py-1 bg-red-500 text-white rounded-2xl cursor-pointer hover: shadow-2xl"
                >
                  Login with Google
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
         </nav>
    
  );
}
