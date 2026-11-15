import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { auth } from "../../../services/firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";

const navLinks = [
  { path: "/dashboard", label: "Dashboard", icon: "📊" },
  { path: "/orders", label: "Orders", icon: "🛒" },
  { path: "/foods/list", label: "Foods", icon: "🍛" },
  { path: "/customerList", label: "Customers", icon: "👥" },
  { path: "/analytics", label: "Analytics", icon: "📈" },
];

export default function Navbar({ onToggleSidebar }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [pendingOrders, setPendingOrders] = useState(0);
  const [adminUser, setAdminUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAdminUser(user);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!adminUser) return;

    const fetchPending = async () => {
      try {
        const token = await adminUser?.getIdToken();
        const res = await fetch("http://127.0.0.1:8000/api/orders/", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();
        const pending = Array.isArray(data)
          ? data.filter((o) => o.status === "pending").length
          : 0;
        setPendingOrders(pending);
      } catch (err) {
        console.log(err, "error");
      }
    };
    fetchPending();
  }, [adminUser]);

  const handleSignout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <nav className=" fixed top-0 left-0 h-16 right-0 z-50 bg-gray-800 text-white shadow-lg  flex items-center px-6 justify-between">
      <div className=" flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="text-gray-400 hover:text-white text-xl"
        >
          {" "}
          ☰{" "}
        </button>

        <Link to="/dashboard" className="flex items-center gap-2">
          <span className="text-2xl">🍛</span>
          <div>
            <p className="font-bold text-amber-400 text-sm leading-none">
              FoodApp
            </p>
            <p className="text-gray-400 text-xs leading-none">
              Admin Dashboard
            </p>
          </div>
        </Link>
      </div>

      <div className=" hidden lg:flex items-center gap-1">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition
              ${
                location.pathname === link.path
                  ? "bg-amber-500 text-white" // ✅ active state
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
          >
            <span>{link.icon}</span>
            {link.label}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <Link to="/orders" className="relative text-gray-300 hover:text-white">
          🔔
          {pendingOrders > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
              {pendingOrders}
            </span>
          )}
        </Link>

        <a
          href="http://localhost:5173"
          target="_blank"
          rel="noreferrer"
          className="hidden lg:flex items-center gap-1 text-xs text-gray-400 hover:text-amber-400 border-gray-600 px-3 py-1 rounded-lg"
        >
          🌐 View Site
        </a>
      </div>
      <div className="relative">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 hover:bg-gray-700 px-3 py-2 rounded-lg transition"
        >
          {adminUser?.photoURL ? (
            <img
              src={adminUser.photoURL}
              alt="admin"
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-sm font-bold">
              {adminUser?.email?.[0]?.toUpperCase() || "A"}
            </div>
          )}
          <div className="hidden lg:block text-left">
            <p className="text-sm font-medium leading-none">
              {adminUser?.displayName || "Admin"}
            </p>
            <p className="text-xs text-gray-400 leading-none mt-1">
              {adminUser?.email}
            </p>
          </div>
          <span className="text-gray-400 text-xs">▼</span>
        </button>

        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl py-2 z-50">
            <Link
              to="/profile"
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm"
              onClick={() => setDropdownOpen(false)}
            >
              👤 My Profile
            </Link>
            <Link
              to="/settings"
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm"
              onClick={() => setDropdownOpen(false)}
            >
              ⚙️ Settings
            </Link>
            <hr className="my-1" />
            <button
              onClick={handleSignout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 text-sm w-full text-left"
            >
              🚪 Sign Out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
