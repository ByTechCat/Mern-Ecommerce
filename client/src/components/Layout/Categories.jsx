import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Jewelry",
    image: "jewelry.jfif",
    link: "/category/jewelry",
  },
  {
    name: "Crochet",
    image: "crochet.jfif",
    link: "/category/crochet",
  },
  {
    name: "Keychains",
    image: "keychain.jfif",
    link: "/category/keychains",
  },
  {
    name: "Phone Charms",
    image: "phonestrap.jpg",
    link: "/category/phone-charms",
  },
];

const Categories = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
  }, []);

  return (
    <section ref={sectionRef} className="max-w-6xl mx-auto px-6 py-16">

      <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
        Shop Categories
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {categories.map((cat, index) => (
          <Link
            key={index}
            to={cat.link}
            className={`group transition-all duration-700 ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: `${index * 120}ms` }}
          >
            <div className="rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-lg hover:shadow-rose-100 transition duration-300">

              <div className="overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="py-4 text-center font-medium text-gray-700">
                {cat.name}
              </div>

            </div>
          </Link>
        ))}

      </div>

    </section>
  );
};

export default Categories;