import { auth } from "./firebase";
const ADMIN_API = "http://127.0.0.1:8000/api";

const getToken = () => {
  return new Promise((resolve) => {
    if (auth.currentUser) {
      resolve(auth.currentUser.getIdToken());
    } else {
      const unsubscribe = auth.onAuthStateChanged((user) => {
        unsubscribe();
        resolve(user ? user.getIdToken() : null);
      });
    }
  });
};

const headers = async () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${await getToken()}`,
});

export const api = {
  // Dashboard
  getStats: async () =>
    fetch(`${ADMIN_API}/dashboard/`, { headers: await headers() }).then((r) =>
      r.json(),
    ),

  // Orders
  getOrders: async () =>
    fetch(`${ADMIN_API}/orders/`, { headers: await headers() }).then((r) =>
      r.json(),
    ),

  updateOrderStatus: async (id, status) =>
    fetch(`${ADMIN_API}/orders/${id}/`, {
      method: "PATCH",
      headers: await headers(),
      body: JSON.stringify({ status }),
    }).then((r) => r.json()),

  // Foods
  getFoods: async () =>
    fetch(`${ADMIN_API}/foods/`, { headers: await headers() }).then((r) =>
      r.json(),
    ),

  createFood: async (data) =>
    fetch(`${ADMIN_API}/foods/`, {
      method: "POST",
      headers: await headers(),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  updateFood: async (id, data) =>
    fetch(`${ADMIN_API}/foods/${id}/`, {
      method: "PATCH",
      headers: await headers(),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  deleteFood: async (id) =>
    fetch(`${ADMIN_API}/foods/${id}/`, {
      method: "DELETE",
      headers: await headers(),
    }),
};

export default api;
