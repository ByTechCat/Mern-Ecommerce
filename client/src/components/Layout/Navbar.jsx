import { useState } from "react";
import { FiSearch, FiHeart, FiUser, FiShoppingCart, FiMenu ,FiArrowRight  } from "react-icons/fi";
import { NavLink, Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { clearAuth } from "../../store/slices/authSlice";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  // const [showBanner, setShowBanner] = useState(true);
 const [dropdownOpen, setDropdownOpen] = useState(false);
const dispatch = useDispatch();
const navigate = useNavigate();
const { user } = useSelector((state) => state.auth);
  const handleLogout = () => {
  dispatch(clearAuth());
  localStorage.removeItem("auth");
  toast.success("Logged out successfully");
  navigate("/login");
};
  

  return (
    <div className="w-full font-[Poppins]">

{/* 
      {showBanner && (
  <div className="bg-pink-200 py-3 text-sm hidden md:flex relative font-semibold">

    <p className="ml-10 font-sans">
  Welcome to our shop! Free Shipping over Rs.5000 
  <Link to="/shop">
  <span className="text-pink-500 inline-flex items-center gap-1 cursor-pointer group">
    
    <span className="relative after:absolute after:left-0 ml-2 after:-bottom-1 after:h-[2px] after:w-0 after:bg-pink-500 after:transition-all after:duration-300 group-hover:after:w-full">
      Shop Now
    </span>

    <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />

  </span></Link>
</p>

    <button
      onClick={() => setShowBanner(false)}
      className="absolute right-4 text-lg cursor-pointer"
    >
      ✕
    </button>

  </div>
)} */}

      <div className="flex items-center justify-between px-8 py-4">

    
    <Link to="/" className="flex items-center gap-2">
  <h1
            className="leading-[1.08] mb-2 sm:mb-3 md:mb-4 font-light
              text-md sm:text-3xl font-[Shizuru] text-pink-800"
           
          >
           
           LazySheep
            
          </h1>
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
  to="/cart" className="p-2 rounded-full hover:bg-pink-200 transition-all duration-200 group cursor-pointer">
    <FiShoppingCart className="text-xl group-hover:text-pink-600" />
</NavLink>

<div className="relative">
  <button
    onClick={() => user ? setDropdownOpen(!dropdownOpen) : navigate("/login")}
    className="p-2 rounded-full hover:bg-pink-200 transition-all duration-200 group"
  >
    <FiUser className="text-xl group-hover:text-pink-600 cursor-pointer" />
  </button>
  {user && dropdownOpen && (
    <div className="absolute right-0 mt-2 w-44 bg-white shadow-lg rounded-xl p-3 z-50">
      <p className="text-sm font-semibold text-gray-700 mb-2 px-2">Hi, {user.name} </p>
      <hr className="mb-2" />
      <NavLink to={`/dashboard/${user?.role === 1 ? "admin" : "user"}`} className="w-full text-left px-2 py-1 text-sm hover:text-pink-500">
       Dashboard
      </NavLink >
     
      <button onClick={handleLogout} className="w-full text-left px-2 py-1  cursor-pointer text-sm hover:text-pink-500">
        Logout
      </button>
    </div>
  )}
</div>


<NavLink
  to="/wishlist" className="p-2 rounded-full hover:bg-pink-200 cursor-pointer transition-all hidden md:block duration-200 group">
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