import { Link, useLocation } from "react-router-dom";

const navLinks = [
  {
    group: "Overview",
    items: [
      { path: "/dashboard", label: "Dashboard", icon: "📊" },
      { path: "/analytics", label: "Analytics", icon: "📈" },
    ],
  },
  {
    group: "Management",
    items: [
      { path: "/orders", label: "Orders", icon: "🛒" },
      { path: "/foods/list", label: "Foods", icon: "🍛" },
      { path: "/customerList", label: "Customers", icon: "👥" },
    ],
  },
  {
    group: "System",
    items: [{ path: "/settings", label: "Settings", icon: "⚙️" }],
  },
];

export default function Sidebar({ isOpen }) {
  const location = useLocation();

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-gray-800 text-white
          transform transition-transform duration-300 z-40 overflow-y-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0`}
      >
        <div className="p-4">
          {navLinks.map((group) => (
            <div key={group.group} className="mb-6">
              {/* Group Label */}
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2 px-3">
                {group.group}
              </p>

              {/* Group Items */}
              {group.items.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 text-sm font-medium transition-all
                      ${
                        isActive
                          ? "bg-amber-500 text-white shadow-lg shadow-amber-500/20"
                          : "text-gray-400 hover:bg-gray-800 hover:text-white"
                      }`}
                  >
                    <span className="text-base">{link.icon}</span>
                    {link.label}

                    {/* Active indicator */}
                    {isActive && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white" />
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* Bottom — version */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
          <p className="text-xs text-gray-600 text-center">
            FoodApp Admin v1.0
          </p>
        </div>
      </aside>

      {/* Mobile overlay — closes sidebar when clicking outside */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => {}}
        />
      )}
    </>
  );
}
