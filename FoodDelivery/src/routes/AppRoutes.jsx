import { BrowserRouter, Route, Routes } from "react-router-dom";
import CustomerLayout from "../layout/CustomerLayout.jsx";
import About from "../pages/customer/About.jsx";
import CheckoutForm from "../pages/customer/CheckoutForm";
import Home from "../pages/customer/Home";
import Menu from "../pages/customer/Menu";
import TrackOrder from "../pages/customer/TrackOrder";
import SpecialFoods from "../pages/customer/SpecialFoods.jsx";
import RecipeDetail from "../pages/customer/RecipeDetail.jsx";
import MenuDetails from "../pages/customer/MenuDetails.jsx";
import ImageSet from "../pages/customer/ImageSet.jsx";
import Orders from "../pages/customer/Orders.jsx";
import OrderHistory from "../pages/customer/OrderHistory.jsx";
import CartHistory from "../pages/customer/CartHistory.jsx";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CustomerLayout />}>
          <Route index element={<Home />} />
          <Route path="/checkout" element={<CheckoutForm />} />
          <Route path="/orderHistory" element={<OrderHistory />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/imageSet" element={<ImageSet />} />
          <Route path="foods/:id" element={<MenuDetails />} />
          <Route path="/track-order" element={<TrackOrder />} />
          <Route path="/about" element={<About />} />
          <Route path="/specialfoods" element={<SpecialFoods />} />
          <Route path="/recipes/:id" element={<RecipeDetail />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/carthistory" element={<CartHistory />} />
          <Route path="/checkoutform" element={<CheckoutForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
