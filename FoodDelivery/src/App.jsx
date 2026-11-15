import "./App.css";
import { CartProvider } from "./context/CartContext.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";
import { useFcmToken } from "./hooks/useFcmToken.js";

function App() {
  useFcmToken();
  return (
    <CartProvider>
      <AppRoutes />
    </CartProvider>
  );
}

export default App;
