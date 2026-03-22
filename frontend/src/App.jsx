import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Product from "./pages/Product";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import PlaceOrder from "./pages/PlaceOrder";
import Orders from "./pages/Orders";
import SearchBar from "./components/SearchBar";
import Userprofile from "./pages/userprofile";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PrivateRoute from "./components/Auth/ProtectedRoute";
import OrderSuccess from "./pages/OrderSuccess";

const App = () => {
  const noLayoutRoutes = ["/login", "/orderSuccess"];

  // Check if current path should have layout or not
  const shouldShowLayout = () => {
    return !noLayoutRoutes.includes(window.location.pathname);
  };

  return (
    <div className="bg-[#F3F9FA] bg-opacity-93">
      <ToastContainer />

      {shouldShowLayout() && <Navbar />}
      {shouldShowLayout() && <SearchBar />}
      <div className="pt-5 md:pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:productId" element={<Product />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/cart"
            element={
              <PrivateRoute>
                <Cart />
              </PrivateRoute>
            }
          />
          <Route
            path="/place-order"
            element={
              <PrivateRoute>
                <PlaceOrder />
              </PrivateRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <PrivateRoute>
                <Orders />
              </PrivateRoute>
            }
          />
          <Route
            path="/userprofile"
            element={
              <PrivateRoute>
                <Userprofile />
              </PrivateRoute>
            }
          />
          <Route
            path="/place-order"
            element={
              <PrivateRoute>
                <PlaceOrder />
              </PrivateRoute>
            }
          />
          <Route
            path="/order-success"
            element={
              <PrivateRoute>
                <OrderSuccess />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
      {shouldShowLayout() && <Footer />}
    </div>
  );
};

export default App;
