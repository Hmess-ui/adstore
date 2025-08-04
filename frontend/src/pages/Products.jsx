import React from "react";
import { Link } from "react-router-dom";

const productList = [
  {
    id: 1,
    name: "Tampon de cire",
    image: "photo_2025-05-20_23-55-15.jpg",
    path: "/products/wax-stamp",
  },
  {
    id: 2,
    name: "Tampon d’encre",
    image: "photo_2025-05-21_00-03-31.jpg",
    path: "/products/ink-stamp",
  },
  {
    id: 3,
    name: "Les Boîtes ",
    image: "photo_2025-07-13_20-08-03.jpg",
    path: "/products/boxes",
  },
];

const Products = () => {
  return (
    <section className="bg-cream py-16 px-6 min-h-screen">
      <h2 className="text-center text-3xl font-serif text-walnut mb-10">
        Nos Produits
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {productList.map((product) => (
          <Link to={product.path} key={product.id} className="group">
            <div className="bg-white shadow rounded-xl overflow-hidden transition hover:scale-105">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-walnut">
                  {product.name}
                </h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Products;