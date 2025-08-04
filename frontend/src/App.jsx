import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import WaxStamp from "./pages/WaxStamp";
import InkStamp from "./pages/InkStamp";
import Boxes from "./pages/Boxes";
import Cart from "./pages/Cart";
import Register from "./pages/Register";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/wax-stamp" element={<WaxStamp />} />
        <Route path="/products/ink-stamp" element={<InkStamp />} />
        <Route path="/products/boxes" element={<Boxes />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;
