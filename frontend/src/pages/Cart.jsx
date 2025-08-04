import React, { useState } from "react";

const Cart = () => {
  const [cart, setCart] = useState([]);
  return (
    <section className="bg-cream min-h-screen py-12 px-4">
      <h2 className="text-3xl text-center text-walnut font-serif mb-10">
        Panier
      </h2>

      {cart.length === 0 ? (
        <p className="text-center text-cocoa">Votre panier est vide.</p>
      ) : (
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          {/*  Liste des articles */}
          <div>
            <h3 className="text-xl font-semibold text-walnut mb-4">
              Articles :
            </h3>
            <ul className="space-y-4">
              {cart.map((item, index) => (
                <li key={index} className="bg-white p-4 rounded shadow">
                  <p className="font-medium text-cocoa">{item.name}</p>
                  <p className="text-sm">Quantité : {item.quantity}</p>
                  <p className="text-sm">Prix unitaire : {item.price} DA</p>
                  <p className="text-sm font-semibold">Total : 5000 DA</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-right font-bold text-dark-walnut">
              Total : 5000 DA
            </p>
          </div>

          {/*  Formulaire */}
          <div>
            <h3 className="text-xl font-semibold text-walnut mb-4">
              Informations de commande :
            </h3>
            <form
              onSubmit={handleSubmit}
              className="bg-white p-6 rounded shadow space-y-4"
            >
              <input
                type="text"
                name="fullName"
                placeholder="Nom complet"
                required
                className="w-full border p-2 rounded"
              />
              <input
                type="email"
                name="email"
                placeholder="Adresse e-mail"
                required
                className="w-full border p-2 rounded"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Téléphone"
                required
                className="w-full border p-2 rounded"
              />
              <textarea
                name="address"
                placeholder="Adresse complète"
                required
                className="w-full border p-2 rounded"
              ></textarea>

              <button
                type="submit"
                className="bg-black text-white px-4 py-2 rounded hover:bg-dark-walnut"
              >
                Valider la commande
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;
