import React from "react";
import {
  FaInstagram,
  FaFacebook,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#F2E2C4] text-cream py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo */}
        <div>
          <img
            src="./images/AD logo 2 black.png"
            alt="Logo A & D Store"
            className="h-12 object-contain transition duration-300 hover:ring-2 hover:ring-almond hover:scale-105 hover:brightness-110 rounded-lg"
          />
        </div>

        {/* Infos de contact */}
        <div className="text-sm text-center md:text-left">
          <p className="mb-2">Contactez-nous :</p>
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt />
              <span>les pins maritime , El mohamadia ,Alger, Algérie</span>
            </div>

            <div className="flex items-center gap-2">
              <FaEnvelope />
              <span>adstoredz@gmail.com</span>
            </div>

            <div className="flex items-center gap-2">
              <FaPhoneAlt />
              <span>+213 540 635 201</span>
            </div>

            <div className="flex gap-3 mt-2">
              <a
                href="https://www.instagram.com/a_d_store._?igsh=MTR2dTBveTlib3Ji"
                target="_blank"
                rel="noreferrer"
                className="hover:text-almond"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/share/14FfTMxHq3M/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-almond"
              >
                <FaFacebook size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-ivory">
        &copy; {new Date().getFullYear()} A & D STORE. Tous droits réservés.
      </p>
    </footer>
  );
};

export default Footer;
