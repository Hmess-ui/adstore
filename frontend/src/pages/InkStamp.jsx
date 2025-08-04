import React from "react";

const inkStamps = [
  {
    id: 1,
    dimension: "6 × 3.5 cm",
    image: "./images/photo_2025-05-21_00-03-37.jpg",
    price: "2200 DA",
  },
  {
    id: 2,
    dimension: "6 × 6 cm",
    image: "./images/photo_2025-05-21_00-03-35.jpg",
    price: "2400 DA",
  },
  {
    id: 3,
    dimension: "6 × 8 cm",
    image: "./images/photo_2025-05-21_00-03-31.jpg",
    price: "2700 DA",
  },
  {
    id: 4,
    dimension: "4 × 10 cm",
    image: ".images/photo_2025-05-21_00-03-32.jpg",
    price: "2900 DA",
  },
  {
    id: 5,
    dimension: "6 × 10 cm",
    image: "./images/photo_2025-05-21_00-03-34.jpg",
    price: "3200 DA",
  },
];

const InkStamp = () => {
  return (
    <section className="bg-cream py-16 px-6 min-h-screen">
      <h2 className="text-center text-3xl font-serif text-walnut mb-10">
        Tampons d’encre
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {inkStamps.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow p-4 text-center"
          >
            <img
              src={item.image}
              alt={item.dimension}
              className="w-full h-44 object-cover rounded"
            />
            <p className="mt-2 font-medium text-cocoa">{item.dimension}</p>
            <p className="text-sm text-dark-walnut">Prix : {item.price}</p>
            <button className="mt-3 bg-black text-white py-1 px-4 rounded hover:bg-black transition">
              Ajouter au panier
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InkStamp;
