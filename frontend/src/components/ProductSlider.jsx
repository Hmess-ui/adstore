import React from "react";

const ProductSlider = () => {
  const products = [
    {
      id: 1,
      name: "Tampon de cire",
      image:
        "./images/frontend/public/images/WhatsApp Image 2025-07-16 at 14.41.08_e7c33369.jpg",
    },
    {
      id: 2,
      name: "Tampon d'encre",
      image:
        "./images/frontend/public/images/WhatsApp Image 2025-07-16 at 14.45.10_ac151441.jpg",
    },
    {
      id: 3,
      name: "Les boites",
      image:
        "./images/frontend/public/images/WhatsApp Image 2025-07-16 at 14.47.03_0d5974c8.jpg",
    },
  ];

  return (
    <section className="bg-main py-12 px-6 text-center">
      <h2 className="text-2xl md:text-3xl font-serif text-walnut mb-6">
        Nos coups de cœur
      </h2>

      <div className="max-w-5xl mx-auto grid grid-cols-3">
        {products.map((product) => (
          <div key={product.id} className="px-3">
            <div className="bg-cream rounded-xl shadow-sm p-4">
              <img
                src={product.image}
                alt={product.name}
                className="h-64 w-full object-cover rounded-lg"
              />
              <p className="mt-4 text-walnut font-medium">{product.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Texte à propos */}
      <div className="mt-10 max-w-3xl mx-auto text-[#5C3A21] text-sm md:text-base leading-relaxed">
        Bienvenue chez <strong>A & D Store</strong>, votre destination pour des
        emballages élégants, écologiques et pleins de charme. Nos produits sont
        conçus pour sublimer chaque envoi.
      </div>

      {/* Bouton */}
      <div className="mt-6">
        <a
          href="/products"
          className="inline-block bg-walnut text-cream px-6 py-3 rounded-lg shadow hover:bg-espresso transition"
        >
          Découvrir tous les produits
        </a>
      </div>
    </section>
  );
};

export default ProductSlider;
