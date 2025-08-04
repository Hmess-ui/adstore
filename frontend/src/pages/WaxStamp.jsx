import React from "react";

const waxStamps = [
  {
    id: 1,
    name: "Tampon en bois",
    image: "./images/photo_2025-05-21_00-01-11.jpg",
    price: "2900da",
  },
  {
    id: 2,
    name: "Tampon royal vert",
    image: "./images/photo_2025-05-21_00-01-03.jpg",
    price: "3950da",
  },
  {
    id: 3,
    name: "Tampon royal rose",
    image: "./images/photo_2025-05-21_00-01-00.jpg",
    price: "3950da",
  },
  {
    id: 4,
    name: "Tampon royal noir",
    image: "./images/photo_2025-05-21_00-00-55.jpg",
    price: "3950da",
  },
  {
    id: 5,
    name: "Tampon royal rouge",
    image: "./images/photo_2025-05-21_00-00-59.jpg",
    price: "3950da",
  },
];

const accessories = [
  {
    id: 1,
    name: "Cire rouge",
    image: "./images/photo_2025-05-25_00-39-58 (2).jpg",
    price: "sachet de cire 650 da",
  },
  {
    id: 2,
    name: "Cire dorée",
    image: "./images/photo_2025-05-25_00-40-01.jpg",
    price: "sachet de cire 650 da",
  },
  {
    id: 3,
    name: "Cire blanche",
    image: "./images/photo_2025-05-25_00-42-26.jpg",
    price: "sachet de cire 650 da",
  },
  {
    id: 4,
    name: "Cire noir",
    image: "./images/photo_2025-05-25_00-41-52.jpg",
    price: "sachet de cire 650 da",
  },
  {
    id: 5,
    name: "Cire rose",
    image: "./images/photo_2025-05-25_00-40-00.jpg",
    price: "sachet de cire 650 da",
  },
  {
    id: 6,
    name: "Cire blue",
    image: "photo_2025-05-25_00-40-00 (2).jpg",
    price: "sachet de cire 650 da",
  },
  {
    id: 7,
    name: "Cire vert",
    image: "photo_2025-05-25_00-39-58.jpg",
    price: "sachet de cire 650 da",
  },
  {
    id: 8,
    name: "Cire violet",
    image: "photo_2025-05-25_00-39-59.jpg",
    price: "sachet de cire 650 da",
  },
  {
    id: 9,
    name: "Cuillère en bois",
    image: "photo_2025-05-25_00-31-57.jpg",
    price: "1000da",
  },
  {
    id: 10,
    name: "Cuillère noir",
    image: "photo_2025-05-25_00-31-55.jpg",
    price: "1200da",
  },
  {
    id: 11,
    name: "Cuillère rose",
    image: "photo_2025-05-25_00-31-57 (2).jpg",
    price: "1200da",
  },
  {
    id: 12,
    name: "Cuillère vert",
    image: "photo_2025-05-25_00-31-56.jpg",
    price: "1200da",
  },
  {
    id: 13,
    name: "Chauffe cire",
    image: "photo_2025-05-20_23-55-13.jpg",
    price: "1400da",
  },
  {
    id: 14,
    name: "Stylo doré",
    image: "photo_2025-05-25_00-40-00.jpg",
    price: "370da",
  },
];

const WaxStamp = () => {
  return (
    <section className="bg-cream py-16 px-6 min-h-screen">
      <h2 className="text-center text-3xl font-serif text-walnut mb-10">
        Tampons de cire & Accessoires
      </h2>

      {/* Tampons */}
      <div className="max-w-6xl mx-auto mb-12">
        <h3 className="text-xl font-semibold text-walnut mb-6">Tampons :</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {waxStamps.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow p-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover rounded"
              />
              <p className="mt-2 text-center text-cocoa">{item.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Accessoires */}
      <div className="max-w-6xl mx-auto">
        <h3 className="text-xl font-semibold text-walnut mb-6">
          Accessoires :
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {accessories.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow p-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-40 object-cover rounded"
              />
              <p className="mt-2 text-center text-cocoa text-sm">{item.name}</p>
              <p className="text-center text-sm text-dark-walnut">
                {item.price}
              </p>
              <button className="mt-3 bg-walnut text- py-1 px-4 rounded hover:bg-[#D6BA8A]  transition">
                Ajouter au panier
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WaxStamp;
