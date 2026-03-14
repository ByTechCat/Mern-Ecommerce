import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const products = [
  { name: "Pearl Bloom Necklace", category: "Jewelry", price: "$48.00", image: "/jewelry.jfif", link: "/product/1" },
  { name: "Daisy Crochet Bag", category: "Crochet", price: "$62.00", image: "/crochet.jfif", link: "/product/2" },
  { name: "Bunny Keychain", category: "Keychains", price: "$14.00", image: "/keychain1.png", link: "/product/3" },
  { name: "Floral Phone Charm", category: "Phone Charms", price: "$18.00", image: "/phonestrap.jpg", link: "/product/4" },
  { name: "Rose Gold Bracelet", category: "Jewelry", price: "$36.00", image: "/jewelry.jfif", link: "/product/5" },
];

const FeaturedProducts = () => {
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -220 : 220,
      behavior: "smooth",
    });
  };

  return (
    <section ref={sectionRef} className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20">

      {/* Header row */}
      <div className="flex items-end justify-between mb-8 sm:mb-10">
        <div>
          <p
            className="text-xs tracking-[0.22em] uppercase mb-2"
            style={{ color: "#C4866E", fontFamily: "'DM Sans', sans-serif" }}
          >
            Handpicked for you
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-light leading-tight"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#3D2418",
              letterSpacing: "-0.01em",
            }}
          >
            Featured <em style={{ color: "#A05C45", fontStyle: "italic" }}>Products</em>
          </h2>
        </div>

        {/* Arrows — only on small/md, hidden on lg */}
        <div className="flex gap-2 lg:hidden">
          <button
            onClick={() => scroll("left")}
            className="w-9 h-9 flex items-center justify-center border transition-colors duration-200 hover:bg-[#F2DDD8]"
            style={{ borderColor: "rgba(61,36,24,0.2)", borderRadius: "2px", color: "#3D2418" }}
          >
            <FiChevronLeft size={16} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-9 h-9 flex items-center justify-center border transition-colors duration-200 hover:bg-[#F2DDD8]"
            style={{ borderColor: "rgba(61,36,24,0.2)", borderRadius: "2px", color: "#3D2418" }}
          >
            <FiChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Cards */}
      <div
        ref={scrollRef}
        className="flex lg:grid lg:grid-cols-5 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible scroll-smooth no-scrollbar"
      >
        {products.map((product, index) => (
          <Link
            key={index}
            to={product.link}
            className={`group flex flex-col flex-shrink-0 w-[180px] sm:w-[210px] lg:w-auto
              transition-all duration-700
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: `${index * 100}ms`, textDecoration: "none" }}
          >
            <div
              className="overflow-hidden mb-3"
              style={{ aspectRatio: "3/4", borderRadius: "4px", background: "#F2DDD8" }}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <p
              className="text-[10px] tracking-[0.18em] uppercase mb-1"
              style={{ color: "#C4866E", fontFamily: "'DM Sans', sans-serif" }}
            >
              {product.category}
            </p>
            <h3
              className="font-light leading-snug mb-1 group-hover:text-[#A05C45] transition-colors duration-200"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "#3D2418", fontSize: "1.05rem" }}
            >
              {product.name}
            </h3>
            <p
              className="text-sm"
              style={{ color: "#A05C45", fontFamily: "'DM Sans', sans-serif" }}
            >
              {product.price}
            </p>
          </Link>
        ))}
      </div>

      {/* View all */}
      <div className="mt-10 sm:mt-12 text-center">
        <Link
          to="/shop"
          className="inline-block px-8 py-3 text-xs tracking-[0.14em] uppercase transition-all duration-200 hover:-translate-y-0.5"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            border: "0.5px solid rgba(61,36,24,0.3)",
            color: "#3D2418",
            borderRadius: "2px",
          }}
        >
          View All Products
        </Link>
      </div>

    </section>
  );
};

export default FeaturedProducts;