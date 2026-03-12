import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout/Layout";

const PageNotFound = () => {
  return (
    <Layout>
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">

      <h1 className="text-6xl sm:text-7xl font-bold text-rose-500">
        404
      </h1>

      <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-600 mt-3 max-w-md">
        The page you're looking for doesn't exist or may have been moved.
      </p>

      <Link
        to="/"
        className="mt-6 px-6 py-2 bg-rose-400 text-white rounded-full hover:bg-rose-500 transition"
      >
        Back to Home
      </Link>

    </div>
    </Layout>
  );
};

export default PageNotFound;