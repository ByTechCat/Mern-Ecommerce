import React, { useState } from "react";
// import {toast} from "react-toastify"
import {toast} from "react-hot-toast"
import Layout from "../../components/Layout/Layout"
import axios from "axios"
import {useNavigate} from "react-router-dom"
const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    answer: "",
  });
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      `${import.meta.env.VITE_API}/api/v1/auth/register`,
      form
    );
    console.log(import.meta.env.VITE_API);
if(res.data.success){
    toast.success(res.data.message)
    navigate("/login");
}else{
    toast.error(res.data.message)
}

  } catch (error) {
    console.log(error);
    toast.error("Something went wrong");
  }
};

  return (
<Layout >
     <div className="min-h-screen bg-gradient-to-b from-[#fffaf6] to-white flex items-center justify-center px-6 py-16">

        <div className="w-full max-w-md bg-white shadow-md rounded-xl p-8">

          <h1 className="text-3xl font-semibold text-gray-800 text-center mb-6">
            Create Account
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-rose-400"
              required
            />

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
                autoComplete="new-password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-rose-400"
              required
            />

            <input
              type="tel"
              name="phone"
               pattern="[0-9]{11}"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}  required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-rose-400"
            />

            <textarea
              name="address"
              placeholder="Address"
              value={form.address}
              onChange={handleChange} required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-rose-400"
            />
            <input
  type="text"
  name="answer"
  placeholder="What is your favorite sport?"
  value={form.answer}
  onChange={handleChange}
  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-rose-400"
  required
/>
            <button
              type="submit"
              className="w-full bg-rose-400 hover:bg-rose-500 text-white py-2 rounded-md transition cursor-pointer"
            >
              Register
            </button>

          </form>

        </div>

      </div>
</Layout>
  );
};

export default Register;