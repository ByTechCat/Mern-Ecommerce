import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="relative w-full">

      {/* Full-width hero image */}
      <img
        src="hero.png"
        alt="handmade jewelry"
        className="w-full sm:h-[525px]  "
      />

      {/* Centered text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-10">
        <p className="text-rose-200 font-medium mb-2 text-xs sm:text-sm md:text-base">
          Handmade Jewelry & Crochet
        </p>

        <h1 className="text-gray-800 font-bold leading-snug mb-3 text-xl sm:text-2xl md:text-4xl">
         Crafted elegance in every detail
        </h1>

        <p className="text-gray-600 mb-4 text-xs sm:text-sm md:text-base max-w-lg">
        Wear your story with our handcrafted jewelry
        </p>

        <Link to='/shop' className="bg-rose-300 hover:bg-rose-400 cursor-pointer text-white px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm md:text-base transition">
       Shop Collection 
        </Link>
       
      </div>

    </div>
  );
};

export default Hero;