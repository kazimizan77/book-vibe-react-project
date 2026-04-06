import React from "react";
import { Link } from "react-router";
import bookImg from "../../assets/hero_img.jpg";

const Banner = () => {
  return (
    <div className="hero bg-[#F3F3F3] min-h-[70vh] rounded-3xl my-8 container mx-auto px-6">
      <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between gap-10">
        <img
          src={bookImg}
          alt="Book"
          className="max-w-[260px] md:max-w-sm rounded-lg object-contain"
        />

        <div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Books to freshen up <br /> your bookshelf
          </h1>

          <Link
            to="/books"
            className="btn mt-8 bg-[#23BE0A] text-white border-none hover:bg-[#1fa709] px-8"
          >
            View The List
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Banner;
