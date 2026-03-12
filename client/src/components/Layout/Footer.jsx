import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#fffaf6] border-t border-rose-100 mt-16">
      
      <div className="max-w-6xl mx-auto px-4 py-5 grid md:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            LazySheep
          </h2>

          <p className="text-gray-500 text-sm mt-3">
            Handmade jewelry and cozy crochet pieces made with care.
          </p>
        </div>

        {/* Navigation */}
        <div className="md:col-span-2 flex md:justify-end items-center">
          <div className="flex gap-6 text-md text-gray-900">
            <Link to="/policy" className="hover:text-rose-400 transition">
              Policy
            </Link>

            <Link to="/about" className="hover:text-rose-400 transition">
              About
            </Link>

            <Link to="/contact" className="hover:text-rose-400 transition">
              Contact
            </Link>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-rose-100 text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} LazySheep
      </div>

    </footer>
  );
};

export default Footer;