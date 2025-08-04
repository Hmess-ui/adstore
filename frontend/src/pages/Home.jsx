import React from "react";
import Navbar from "../components/Navbar";
import ProductSlider from "../components/ProductSlider";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      {/* Section 2 : Présentation */}
      <section className="py-20 px-6 text-center bg-cream">
        <h2 className="text-3xl md:text-4xl font-serif text-[#5C3A21] tracking-wide mb-4">
          Minimal Packaging for a Natural Feel
        </h2>
        <p className="text-[#5C3A21] max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          Découvrez notre collection d'emballages soigneusement conçus pour
          mettre en valeur vos produits avec simplicité, élégance et une touche
          artisanale.
        </p>
      </section>

      {/* Phrase calligraphiée */}
      <section className="py-16 bg-cream text-center">
        <h2 className="text-2xl md:text-3xl italic font-light text-[#D6BA8A]  tracking-wide">
          "Une touche de douceur dans chaque détail"
        </h2>
      </section>
      <ProductSlider />
      {/* Section finale décorative */}
      <section className="bg-walnut py-16 text-center text-[#D6BA8A] ">
        <h2 className="text-3xl font-serif mb-4">
          Merci pour votre confiance 🌿
        </h2>
        <p className="max-w-xl mx-auto text-[#D6BA8A]  md:text-lg font-light">
          Chez A & D Store, chaque détail compte. Nous espérons que vous
          trouverez l'emballage parfait pour sublimer vos créations.
        </p>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default Home;
