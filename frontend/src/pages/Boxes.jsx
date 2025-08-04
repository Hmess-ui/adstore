import React from "react";

const boxes = [
  {
    id: 1,
    dimension: "10 × 10 × 5 cm",
    image: "./images/photo_2025-05-25_00-26-59.jpg",
    price25: "1100 DA",
    price50: "2200 DA",
  },
  {
    id: 2,
    dimension: "15 × 10 × 5 cm",
    image: "./images/photo_2025-05-25_00-30-52 (2).jpg",
    price25: "1380 DA",
    price50: "2750 DA",
  },
  {
    id: 3,
    dimension: "20 × 13 × 6.5 cm",
    image: "./images/photo_2025-05-25_00-30-53.jpg",
    price25: "1700 DA",
    price50: "3400 DA",
  },
  {
    id: 4,
    dimension: "23 × 20 × 8 cm",
    image: "./images/photo_2025-05-25_00-30-54.jpg",
    price25: "2100 DA",
    price50: "4200 DA",
  },
  {
    id: 5,
    dimension: "40 × 30 × 8 cm",
    image: "./images/photo_2025-05-25_00-30-55.jpg",
    price25: "3500 DA",
    price50: "7000 DA",
  },
];

const Boxes = () => {
  return (
    <section className="bg-cream py-16 px-6 min-h-screen">
      <h2 className="text-center text-3xl font-serif text-walnut mb-10">
        Les Boîtes{" "}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {boxes.map((box) => (
          <div
            key={box.id}
            className="bg-white rounded-lg shadow p-4 text-center"
          >
            <img
              src={box.image}
              alt={box.dimension}
              className="w-full h-48 object-cover rounded"
            />
            <p className="mt-3 font-semibold text-cocoa">{box.dimension}</p>
            <p className="text-sm text-dark-walnut">
              Prix (25 pcs) : {box.price25}
            </p>
            <p className="text-sm text-dark-walnut">
              Prix (50 pcs) : {box.price50}
            </p>
            <button className="mt-3 bg-walnut text-white py-1 px-4 rounded hover:bg-[#D6BA8A]  transition">
              Ajouter au panier
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Boxes;
