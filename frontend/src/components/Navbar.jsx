import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full  h-24 flex justify-between items-center   px-18 ">
      <div className="flex gap-8   text-sm uppercase tracking-wide font-light  pt-2 items-center text-[#5C3A21] ">
        <Link to="/" className="hover:text-walnut transition">
          Accueil
        </Link>
        <Link to="/products" className="hover:text-walnut transition">
          Produits
        </Link>

        <Link to="/cart" className="hover:text-walnut transition">
          Panier
        </Link>
      </div>

      <img src="/images/logo.png" alt="Logo" className="h-full" />

      <div className="flex items-center gap-8">
        <FaInstagram />
        <FaFacebook />
        <FaTwitter />
      </div>
    </nav>
  );
};

export default Navbar;
