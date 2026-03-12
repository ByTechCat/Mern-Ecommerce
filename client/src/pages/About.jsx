import React from "react";
import Layout from "../components/Layout/Layout";
import { BsStars } from "react-icons/bs";

const About = () => {
  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-6 py-16">

       <h1 className="flex items-center justify-center gap-3 text-4xl font-bold text-gray-800 mb-10">
  <BsStars className="text-rose-400 text-xl" />
  About LazySheep
  <BsStars className="text-rose-400 text-xl" />
</h1>

        <div className="grid md:grid-cols-2 gap-10 items-center">

     
          <img
            src="logo.png"
            alt="handmade crochet"
            className=" w-full"
          />

          {/* Text */}
          <div className="space-y-4 text-gray-600">

            <p>
              LazySheep started with a simple idea: creating small handmade
              pieces that bring a little joy to everyday life.
            </p>

            <p>
              From beaded jewelry to cozy crochet creations, every item is
              carefully crafted by hand. Each piece is unique, made with
              patience, creativity, and attention to detail.
            </p>

            <p>
              We also love making custom designs so you can have something
              truly personal — whether it's a special gift or something just
              for yourself.
            </p>

            <p>
              Thank you for supporting handmade work and small creators.
            </p>

          </div>

        </div>
      </div>
    </Layout>
  );
};

export default About;