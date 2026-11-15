// FoodAdmin/src/pages/Foods/FoodEdit.jsx
import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getAuth } from "firebase/auth";
import React from 'react';

const API_BASE = "http://127.0.0.1:8000/api";

const CATEGORIES = [
  "Local dish",
  "Local Foods",
  "International dish",
  "Soups",
  "Rice dishes",
  "Drinks",
  "Desserts",
  "Snacks",
];

export default function FoodEdit() {
  const { id } = useParams();          
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    is_available: true,
    image: null,
  });

  const getToken = async () => {
    const user = getAuth().currentUser;
    return user ? await user.getIdToken() : null;
  };

  
  useEffect(() => {
    const fetchFood = async () => {
      try {
        const token = await getToken();
        const res = await fetch(`${API_BASE}/foods/${id}/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        setForm({
          name: data.name || "",
          description: data.description || "",
          category: data.category || "",
          price: data.price || "",
          is_available: data.is_available ?? true,
          image: null,
        });

        
        if (data.image) setImagePreview(data.image);

      } catch (err) {
        console.error("Failed to load food:", err);
        alert("Failed to load food details");
      } finally {
        setLoading(false);
      }
    };

    fetchFood();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setForm((prev) => ({ ...prev, image: file }));
    setImagePreview(URL.createObjectURL(file));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.price || isNaN(form.price)) newErrors.price = "Valid price is required";
    if (Number(form.price) < 0) newErrors.price = "Price cannot be negative";
    if (!form.category) newErrors.category = "Category is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSaving(true);
    try {
      const token = await getToken();

      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("category", form.category);
      formData.append("price", form.price);
      formData.append("is_available", form.is_available);
    
      if (form.image) formData.append("image", form.image);

      const res = await fetch(`${API_BASE}/foods/${id}/`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        console.error("Update failed:", err);
        alert("Failed to update food");
        return;
      }

      navigate("/foods/list");
    } catch (err) {
      console.error("Error updating food:", err);
      alert("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin text-4xl">🍛</div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link to="/foods" className="text-gray-400 hover:text-gray-600 transition text-sm">
          ← Foods
        </Link>
        <span className="text-gray-300">/</span>
        <h1 className="text-2xl font-bold text-gray-800">Edit Food</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Image */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-700 mb-4">Food Image</h2>
          <div className="flex items-center gap-6">
            <div className="w-28 h-28 rounded-xl border-2 border-dashed border-gray-200 overflow-hidden flex items-center justify-center bg-gray-50">
              {imagePreview ? (
                <img src={imagePreview} alt="preview" className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl">🍛</span>
              )}
            </div>
            <div>
              <label className="cursor-pointer bg-amber-50 text-amber-600 border border-amber-200 px-4 py-2 rounded-xl text-sm font-medium hover:bg-amber-100 transition">
                Change Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
              <p className="text-gray-400 text-xs mt-2">Leave blank to keep current image</p>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
          <h2 className="font-semibold text-gray-700 mb-2">Food Details</h2>

          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">Food Name *</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                errors.name ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Category *</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white ${
                  errors.category ? "border-red-400" : "border-gray-200"
                }`}
              >
                <option value="">Select category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && (
                <p className="text-red-500 text-xs mt-1">{errors.category}</p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Price ($) *</label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                step="0.01"
                min="0"
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                  errors.price ? "border-red-400" : "border-gray-200"
                }`}
              />
              {errors.price && (
                <p className="text-red-500 text-xs mt-1">{errors.price}</p>
              )}
            </div>
          </div>

          {/* Availability toggle */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <p className="font-medium text-gray-700 text-sm">Available on Menu</p>
              <p className="text-gray-400 text-xs">Customers can see and order this item</p>
            </div>
            <button
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, is_available: !prev.is_available }))}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                form.is_available ? "bg-green-500" : "bg-gray-300"
              }`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                form.is_available ? "translate-x-6" : "translate-x-1"
              }`} />
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-end">
          <Link
            to="/foods"
            className="px-6 py-3 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition font-medium"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3 bg-amber-500 text-white rounded-xl hover:bg-amber-600 transition font-medium disabled:opacity-60 flex items-center gap-2"
          >
            {saving ? (
              <>
                <span className="animate-spin">⏳</span> Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}