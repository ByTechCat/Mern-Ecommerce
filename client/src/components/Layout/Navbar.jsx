import { useState } from "react";
import { FiSearch, FiHeart, FiUser, FiShoppingCart, FiMenu ,FiArrowRight  } from "react-icons/fi";
import { NavLink , Link} from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  return (
    <div className="w-full font-[Poppins]">


      {showBanner && (
  <div className="bg-pink-200 py-3 text-sm hidden md:flex relative font-semibold">

    <p className="ml-10 font-sans">
  Welcome to our shop! Enjoy free shipping on orders 10k & up.  
  
  <span className="text-pink-500 inline-flex items-center gap-1 cursor-pointer group">
    
    <span className="relative after:absolute after:left-0 ml-2 after:-bottom-1 after:h-[2px] after:w-0 after:bg-pink-500 after:transition-all after:duration-300 group-hover:after:w-full">
      Shop Now
    </span>

    <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />

  </span>
</p>

    <button
      onClick={() => setShowBanner(false)}
      className="absolute right-4 text-lg cursor-pointer"
    >
      ✕
    </button>

  </div>
)}

      <div className="flex items-center justify-between px-8 py-4">

    
    <Link to="/" className="flex items-center gap-2">
  <img
    src="/logo.png"
    alt="LazySheep logo"
    className="h-12 pt-2"
  />

  <span className="text-2xl font-bold text-pink-500 font-[shizuru]">
    LazySheep
  </span>
</Link>

    <div className="hidden md:flex justify-between items-center w-[500px]">
<NavLink
  to="/"
  className="relative after:absolute after:left-0 after:-bottom-1 
  after:h-[2px] after:w-0 after:bg-pink-500 after:transition-all after:duration-300 hover:after:w-full"
>Home</NavLink>

  <NavLink to="/shop" className="relative after:absolute after:left-0 after:-bottom-1 
  after:h-[2px] after:w-0 after:bg-pink-500 after:transition-all after:duration-300 hover:after:w-full">Shop</NavLink>

  <NavLink to="/about" className="relative after:absolute after:left-0 after:-bottom-1 
  after:h-[2px] after:w-0 after:bg-pink-500 after:transition-all after:duration-300 hover:after:w-full">About</NavLink>

  <NavLink to="/contact" className="relative after:absolute after:left-0 after:-bottom-1 
  after:h-[2px] after:w-0 after:bg-pink-500 after:transition-all after:duration-300 hover:after:w-full">Contact</NavLink>

</div>

       
       <div className="flex items-center gap-5 text-xl">
<NavLink
  to="/cart" className="p-2 rounded-full hover:bg-pink-200 transition-all duration-200 group">
    <FiShoppingCart className="text-xl group-hover:text-pink-600" />
</NavLink>
<NavLink
  to="/register" className="p-2 rounded-full hover:bg-pink-200 transition-all duration-200 group">
    <FiUser className="text-xl group-hover:text-pink-600" />
</NavLink>

<NavLink
  to="/wishlist" className="p-2 rounded-full hover:bg-pink-200 transition-all hidden md:block duration-200 group">
    <FiHeart className="text-xl group-hover:text-pink-600" />
</NavLink>
 

  <button
    className="text-2xl md:hidden"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    <FiMenu />
  </button>

</div>
      </div>

      {menuOpen && (
        <div className="fixed right-0 top-0 w-50 h-full bg-[#fffef4] shadow-lg p-6 z-10">
            <div className="flex justify-end mb-6">
      <button
        className="text-2xl"
        onClick={() => setMenuOpen(false)}
      >
        ✕
      </button>
    </div>
        <ul className="space-y-4 text-md">

  <li>
    <NavLink to="/">Home</NavLink>
  </li>

  <li>
    <NavLink to="/shop">Shop</NavLink>
  </li>

  <li>
    <NavLink to="/about">About</NavLink>
  </li>

  <li>
    <NavLink to="/contact">Contact</NavLink>
  </li>

  <hr />

  <li>
    <NavLink to="/wishlist">Wishlist</NavLink>
  </li>

</ul>
        </div>
      )}

    </div>
  );
}