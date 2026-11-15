// FoodAdmin/src/pages/Foods/FoodList.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAuth } from "firebase/auth";
import React from 'react';

const API_BASE = "http://127.0.0.1:8000/api";

export default function FoodList() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [deletingId, setDeletingId] = useState(null);

  const getToken = async () => {
    const user = getAuth().currentUser;
    return user ? await user.getIdToken() : null;
  };

  useEffect(() => {
    const fetchFoods = async () => {
    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/foods/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setFoods(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load foods:", err);
    } finally {
      setLoading(false);
    }
  };
    fetchFoods();
  }, []);

  

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this food item?")) return;
    setDeletingId(id);
    try {
      const token = await getToken();
      await fetch(`${API_BASE}/foods/${id}/`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setFoods((prev) => prev.filter((f) => f.id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete food");
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleAvailable = async (food) => {
    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/foods/${food.id}/`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ is_available: !food.is_available }),
      });
      const updated = await res.json();
      setFoods((prev) => prev.map((f) => (f.id === food.id ? updated : f)));
    } catch (err) {
      console.error("Toggle failed:", err);
    }
  };

  // Derived — filtered foods
  const categories = ["all", ...new Set(foods.map((f) => f.category).filter(Boolean))];

  const filtered = foods.filter((food) => {
    const matchSearch = food.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = filterCategory === "all" || food.category === filterCategory;
    return matchSearch && matchCategory;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin text-4xl">🍛</div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Foods</h1>
          <p className="text-gray-500 text-sm">{foods.length} items on menu</p>
        </div>
        <Link
          to="/foods/create"
          className="bg-amber-500 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-amber-600 transition flex items-center gap-2 w-fit"
        >
          + Add Food
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search foods..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "all" ? "All Categories" : cat}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Food
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-gray-400">
                    No foods found
                  </td>
                </tr>
              ) : (
                filtered.map((food) => (
                  <tr key={food.id} className="hover:bg-gray-50 transition">
                    {/* Food info */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {food.image ? (
                          <img
                            src={food.image}
                            alt={food.name}
                            className="w-12 h-12 rounded-xl object-cover border border-gray-100"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-xl">
                            🍛
                          </div>
                        )}
                        <div>
                          <p className="font-semibold text-gray-800 text-sm">
                            {food.name}
                          </p>
                          <p className="text-gray-400 text-xs line-clamp-1 max-w-xs">
                            {food.description}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-6 py-4">
                      <span className="bg-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded-full">
                        {food.category || "Uncategorized"}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4">
                      <span className="font-bold text-amber-600">
                        ${Number(food.price).toFixed(2)}
                      </span>
                    </td>

                    {/* Availability toggle */}
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleToggleAvailable(food)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          food.is_available ? "bg-green-500" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                            food.is_available ? "translate-x-6" : "translate-x-1"
                          }`}
                        />
                      </button>
                      <span className={`ml-2 text-xs font-medium ${
                        food.is_available ? "text-green-600" : "text-gray-400"
                      }`}>
                        {food.is_available ? "Available" : "Hidden"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/foods/${food.id}/edit`}
                          className="px-3 py-1.5 text-xs bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition font-medium"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(food.id)}
                          disabled={deletingId === food.id}
                          className="px-3 py-1.5 text-xs bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition font-medium disabled:opacity-50"
                        >
                          {deletingId === food.id ? "..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 text-xs text-gray-400">
          Showing {filtered.length} of {foods.length} foods
        </div>
      </div>
    </div>
  );
}