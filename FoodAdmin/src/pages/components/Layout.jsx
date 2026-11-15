// FoodAdmin/src/pages/components/Layout.jsx
import { useState } from "react";
import Navbar from "./layouts/Navbar";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex pt-16">
        {" "}
        {/* pt-16 offsets fixed navbar */}
        <Sidebar isOpen={sidebarOpen} />
        <main
          className={`flex-1 p-6 transition-all ${
            sidebarOpen ? "lg:ml-64" : "lg:ml-0"
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
