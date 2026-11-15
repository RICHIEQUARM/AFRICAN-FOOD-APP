import Navbar from "../components/layouts/Navbar";
import { useState } from "react";
import Sidebar from "../components/SideBar";
import Footer from "../components/layouts/Footer";
import { Outlet } from "react-router";

export default function CustomLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex flex-1 pt-16">
        <Sidebar isOpen={sidebarOpen} />

        <main
          className={`flex-1 p-6 transition-all duration-300 ${
            sidebarOpen ? "lg:ml-64" : "lg:ml-0"
          }`}
        >
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
