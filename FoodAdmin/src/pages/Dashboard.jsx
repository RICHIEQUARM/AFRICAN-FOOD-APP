import React from "react";
import { useEffect, useState } from "react";
import {
  ClipboardList,
  Clock,
  ChefHat,
  CheckCircle,
  XCircle,
  CloudOff,
  Utensils,
} from "lucide-react";
import { api } from "../services/api";

const CARD_CONFIG = [
  {
    key: "total_orders",
    label: "Orders",
    icon: ClipboardList,
    color: "bg-blue-50 text-blue-600",
  },
  {
    key: "pending_orders",
    label: "Pending",
    icon: Clock,
    color: "bg-amber-50 text-amber-600",
  },
  {
    key: "preparing_orders",
    label: "Preparing",
    icon: ChefHat,
    color: "bg-orange-50 text-orange-600",
  },
  {
    key: "delivered_orders",
    label: "Delivered",
    icon: CheckCircle,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    key: "cancelled_orders",
    label: "Cancelled",
    icon: XCircle,
    color: "bg-red-50 text-red-600",
  },
  {
    key: "total_foods",
    label: "Foods",
    icon: Utensils,
    color: "bg-purple-50 text-purple-600",
  },
];

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoadiing] = useState(true);

  useEffect(() => {
    api
      .getStats()
      .then((data) => setStats(data))
      .catch((err) => console.error("dashboard could not load", err))
      .finally(() => setLoadiing(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {CARD_CONFIG.map((c) => (
          <div
            key={c.key}
            className="h-28 rounded-xl bg-gray-100 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (!stats) {
    return <p className="text-red-500"> Failed to load Dashboard</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {CARD_CONFIG.map(({ key, label, color, icon: IconComponent }) => (
          <div
            key={key}
            className="rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow bg-white"
          >
            <div
              className={`inline-flex items-center justify-center w-10 h-10 rounded-lg mb-3 ${color} `}
            >
              <IconComponent size={20} />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {typeof stats[key] === "object"
                ? stats[key]?.count
                : (stats[key] ?? 0)}
            </p>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-md"></p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
