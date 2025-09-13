import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./Components/Navbar/Navbar";
import "./App.css";

// Import all pages with default exports
import { Shop } from "./Pages/Shop";
import Shopcategory from "./Pages/Shopcategory";
import { Product } from "./Pages/Product";
import { Cart } from "./Pages/Cart";
import { Login } from "./Pages/Login";
import { Footer } from "./Components/Footer/Footer";
import men_banner from "./Components/Assets/mens-banner.jpg";
import women_banner from "./Components/Assets/womens-banner.webp";
import kids_banner from "./Components/Assets/kids-banner.jpeg";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route
            path="/Mens"
            element={<Shopcategory banner={men_banner} category="Men" />}
          />
          <Route
            path="/Womens"
            element={<Shopcategory banner={women_banner} category="Women" />}
          />
          <Route
            path="/Kids"
            element={<Shopcategory banner={kids_banner} category="Kids" />}
          />
          <Route path="/product" element={<Product />} />
          <Route path="/product/:productId" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </>
  );
}

export default App;
