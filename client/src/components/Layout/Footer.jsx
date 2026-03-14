import React from "react";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#fffaf6] border-t border-rose-100 mt-16 font-[poppins]">

      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center md:items-center justify-between gap-6">

        {/* Brand */}
        <div className="text-center md:text-left">
          <h2 className="text-xl font-semibold text-gray-800">
            LazySheep
          </h2>

          <p className="text-gray-500 text-sm flex justify-center md:justify-start items-center gap-1">
            Made with
            <FaHeart className="text-rose-500 text-sm" />
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-6 text-sm text-gray-700">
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

        {/* Copyright */}
        <div className="text-sm text-gray-500 text-center md:text-right">
          © {new Date().getFullYear()} LazySheep
        </div>

      </div>

    </footer>
  );
};

export default Footer;