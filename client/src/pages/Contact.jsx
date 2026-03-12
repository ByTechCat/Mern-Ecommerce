import React from "react";
import Layout from "../components/Layout/Layout";

const Contact = () => {
  return (
    <Layout>
      <div className="min-h-[70vh] flex items-center justify-center px-6 py-16">

        <div className="max-w-4xl w-full grid md:grid-cols-2 gap-10 bg-white shadow-sm rounded-lg p-8">

          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Contact Us
            </h1>

            <p className="text-gray-600 mb-6">
              Questions about an order or a custom piece? Send a message and
              we'll get back to you as soon as possible.
            </p>

            <div className="space-y-3 text-gray-700">
              <p>
                <span className="font-medium">Email:</span> lazysheep.studio@gmail.com
              </p>

              <p>
                <span className="font-medium">Phone:</span> +92 300 0000000
              </p>

              <p>
                <span className="font-medium">Location:</span> Lahore, Pakistan
              </p>
            </div>
          </div>

          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-rose-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-rose-400"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-rose-400"
            ></textarea>

            <button
              type="submit"
              className="bg-rose-400 text-white px-6 py-2 rounded-full hover:bg-rose-500 transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </Layout>
  );
};

export default Contact;