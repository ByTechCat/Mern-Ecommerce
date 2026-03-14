import React, { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { toast } from "react-hot-toast"
import Layout from "../../components/Layout/Layout"
import axios from "axios"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useDispatch } from "react-redux"
import { setAuth } from "../../store/slices/authSlice"

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API}/api/v1/auth/login`,
        form
       
      );
      if (res.data.success) {
        toast.success(res.data.message);
        dispatch(setAuth({
          user: res.data.user,
          token: res.data.token,
        }));
        localStorage.setItem('auth', JSON.stringify(res.data))
        navigate( location.state||"/");
      } else {
        toast.error(res.data.message)
      }
   } catch (error) {
  console.log(error);
  toast.error(error.response?.data?.message || "Something went wrong");
}
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-[#fffaf6] to-white flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md bg-white shadow-md rounded-xl p-8">
          <h1 className="text-3xl font-semibold text-gray-800 text-center mb-6">
            Login to Your Account
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-rose-400"
              required
            />
            <input
              type="password"
              name="password"
                autoComplete="current-password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-rose-400"
              required
            />
            <p>Don't have an account? <Link to="/register"><span className="text-pink-500 inline-flex items-center gap-1 cursor-pointer group">
              <span className="relative after:absolute after:left-0 ml-2 after:-bottom-1 after:h-[2px] after:w-0 cursor-pointer after:bg-pink-500 after:transition-all after:duration-300 group-hover:after:w-full">
                Register here
              </span>
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            </Link>
            </p>
            <button
              type="submit"
              className="w-full bg-rose-400 hover:bg-rose-500 text-white py-2 rounded-md transition cursor-pointer"
           onClick={() => {navigate('/forgot-password')}}
           >
             Forgot Password?
            </button>
            <button
              type="submit"
              className="w-full bg-rose-400 hover:bg-rose-500 text-white py-2 rounded-md transition cursor-pointer"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </Layout>
  )
}

export default Login