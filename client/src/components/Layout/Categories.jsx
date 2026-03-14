import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const categories = [
  { name: "Jewelry", image: "/1.png", link: "/category/jewelry" },
  { name: "Crochet", image: "/2.png", link: "/category/crochet" },
  { name: "Phone Charms", image: "/3.png", link: "/category/phone-charms" },
   { name: "Keychains", image: "/4.png", link: "/category/keychains" },
];

const Categories = () => {
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -260 : 260,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20"
    >
      {/* Header row */}
      <div className="flex items-end justify-between mb-8 sm:mb-10">
        <div>
          <p
            className="text-xs tracking-[0.22em] uppercase mb-2"
            style={{ color: "#C4866E", fontFamily: "'DM Sans', sans-serif" }}
          >
            Explore
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-light leading-tight"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#3D2418",
              letterSpacing: "-0.01em",
            }}
          >
            Shop <em style={{ color: "#A05C45", fontStyle: "italic" }}>Categories</em>
          </h2>
        </div>

        {/* Arrows — visible on mobile, hidden on lg */}
        <div className="flex gap-2 lg:hidden">
          <button
            onClick={() => scroll("left")}
            className="w-9 h-9 flex items-center justify-center border transition-colors duration-200 hover:bg-[#F2DDD8]"
            style={{
              borderColor: "rgba(61,36,24,0.2)",
              borderRadius: "2px",
              color: "#3D2418",
            }}
          >
            <FiChevronLeft size={16} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-9 h-9 flex items-center justify-center border transition-colors duration-200 hover:bg-[#F2DDD8]"
            style={{
              borderColor: "rgba(61,36,24,0.2)",
              borderRadius: "2px",
              color: "#3D2418",
            }}
          >
            <FiChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Cards container */}
      <div
        ref={scrollRef}
        className="flex lg:grid lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible scroll-smooth no-scrollbar"
      >
        {categories.map((cat, index) => (
          <Link
            key={index}
            to={cat.link}
            className={`group relative overflow-hidden flex-shrink-0 w-[200px] sm:w-[230px] lg:w-auto
              transition-all duration-700
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{
              transitionDelay: `${index * 120}ms`,
              borderRadius: "4px",
            }}
          >
            {/* Image */}
            <div className="overflow-hidden" style={{ aspectRatio: "1/1" }}>
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

           
            <div
              className="absolute inset-0 transition-opacity duration-300"
              style={{
                background:
                  "linear-gradient(to top, rgba(61,36,24,0.72) 0%, rgba(61,36,24,0.15) 45%, transparent 70%)",
              }}
            />

    
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
            
              <p
                className="text-xs tracking-[0.16em] uppercase flex items-center gap-1.5 transition-all duration-300 group-hover:gap-2.5"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: "#F2DDD8",
                  opacity: 0.75,
                }}
              >
                Shop now <span className="text-[10px]">→</span>
              </p>
            </div>

           
            <div
              className="absolute bottom-0 left-0 right-0 h-[2px] transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100"
              style={{ background: "#C4866E" }}
            />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;