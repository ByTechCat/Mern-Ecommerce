import React, { useState } from "react";
import { toast } from "react-hot-toast";
import Layout from "../../components/Layout/Layout";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [form, setForm] = useState({
    email: "",
    newPassword: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API}/api/v1/auth/forgot-password`,
        form
      );
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/login");
      } else {
        toast.error(res.data.message);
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
            Reset Password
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
  type="text"
  name="answer"
  placeholder="What is your favorite sport?"
  value={form.answer}
  onChange={handleChange}
  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-rose-400"
  required
/>
            <input
              type="password"
              name="newPassword"
              placeholder="New Password"
              autoComplete="new-password"
              value={form.newPassword}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-rose-400"
              required
            />

            <button
              type="submit"
              className="w-full bg-rose-400 hover:bg-rose-500 text-white py-2 rounded-md transition cursor-pointer"
            >
              Reset Password
            </button>

            <p className="text-sm text-center text-gray-500">
              Remember your password?{" "}
              <Link to="/login" className="text-rose-500 hover:underline">
                Back to Login
              </Link>
            </p>

          </form>
        </div>
      </div>
    </Layout>
  );
};

export default ForgotPassword;