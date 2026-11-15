import { BrowserRouter, Route, Routes } from "react-router-dom";
import CustomLayout from "../pages/layout/CustomLayout";
import DashBoard from "../pages/Dashboard";
import FoodCreate from "../pages/food/FoodCreate";
import FoodEdit from "../pages/food/FoodEdit";
import FoodList from "../pages/food/FoodList";
import OrderList from "../pages/Orders/OrderList";
import Adminlogin from "../pages/Adminlogin";
import Orderdetails from "../pages/Orders/Orderdetails";
import Analytics from "../pages/Analytics";
import CustomerList from "../pages/Customers/CustomerList";
import React from 'react';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CustomLayout />}>
          <Route path="/dashboard" element={<DashBoard />} />
          <Route path="/foods/list" element={<FoodList />} />
          <Route path="/foods/create" element={<FoodCreate />} />
          <Route path="/foods/:id/edit/" element={<FoodEdit />} />
          <Route path="/orders" element={<OrderList />} />
          <Route path="/orderdetails" element={<Orderdetails />} />
          <Route path="/login" element={<Adminlogin />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="customerList" element={<CustomerList />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
