import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="relative w-full overflow-hidden">
  <img
    src="img2.png"
    alt="handmade jewelry"
    className="w-full h-[240px] sm:h-[420px] md:h-[460px] lg:h-[560px]  "
  />
      <div className="absolute inset-0 flex items-center px-5 sm:px-10 md:px-16 lg:px-24">
        <div className="w-full max-w-xs sm:max-w-sm md:max-w-lg lg:max-w-2xl">

          <p
            className="mb-2 sm:mb-3 text-[9px] sm:text-[10px] md:text-xs tracking-[0.2em] uppercase "
            style={{ color: "#C4866E", fontFamily: "'DM Sans', sans-serif" }}
          >
            Handmade Jewelry & Crochet
          </p>

          <h1
            className="leading-[1.08] mb-2 sm:mb-3 md:mb-4 font-light
              text-2xl sm:text-3xl md:text-5xl lg:text-6xl"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#3D2418",
              letterSpacing: "-0.01em",
            }}
          >
            Crafted with{" "}
            <em style={{ color: "#A05C45", fontStyle: "italic" }}>elegance,</em>
            <br />
            in every detail
          </h1>

          <p
            className="mb-4 sm:mb-5 md:mb-7
              text-[11px] sm:text-sm md:text-base
              max-w-[200px] sm:max-w-xs md:max-w-sm"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              color: "#3D2418",
              opacity: 0.55,
              lineHeight: 1.75,
            }}
          >
            Wear your story with our handcrafted jewelry
          </p>

          <Link
            to="/shop"
            className="inline-block transition-all duration-200 hover:-translate-y-0.5
              px-4 py-2 text-[9px]
              sm:px-5 sm:py-2.5 sm:text-[10px]
              md:px-7 md:py-3 md:text-xs"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              background: "#A05C45",
              color: "#FAF7F2",
              borderRadius: "2px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            View Products
          </Link>

        </div>
      </div>

      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Sans:wght@300;400&display=swap"
      />
    </div>
  );
};

export default Hero;