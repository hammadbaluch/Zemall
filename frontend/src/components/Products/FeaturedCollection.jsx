import React from "react";
import { Link } from "react-router-dom";
import featured from "../../assets/baluchModel.png";

const FeaturedCollection = () => {
  return (
    <section className="py-16 px-4 lg:px-0">
      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center bg-green-50 rounded-3xl">
        {/* Left Content */}
        <div className="lg:w-1/2 p-8 text-center lg:text-left">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">
            Crafted in Balochistan
          </h2>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Where Tradition Meets Modern Grace
          </h2>
          <p className="text-lg text-gray-600 mb-6 ">
            Zimal blends the timeless beauty of Balochi craftsmanship with contemporary fashion — made for those who carry culture with confidence.
          </p>
          <Link
            to="/collections/all"
            className="bg-black text-white px-6 py-3 rounded-lg text-lg hover:bg-gray-800"
          >
            Explore Collection
          </Link>
        </div>

        {/* Right Content - Image*/}
        <div className="lg:w-1/2">
          <img
            src={featured}
            alt="Featured Collection"
            className="w-full h-full object-cover lg:rounded-tr-3xl lg:rounded-br-3xl rounded-t-3xl lg:rounded-none"
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;
