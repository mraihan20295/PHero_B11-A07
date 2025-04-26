import React from "react";
import "../../App.css";

const Hero = () => {
  return (
    <div className="max-sm:py-30 sm:py-48 max-sm:text-center text-white relative flex justify-center items-center">
      <div className="absolute -z-10 inset-0 max-md:bg-cover md:bg-size-[135%] bg-[url(https://i.ibb.co.com/Kcqvjy3V/Banner-min.jpg)] bg-no-repeat bg-position-[center_right] -scale-x-100"></div>
      <div className="wrapper flex flex-col gap-5 max-sm:items-center">
        <h1 className="text-5xl font-semibold max-w-[630px]">
          Bid on Unique Items from Around the World
        </h1>
        <p className="font-light text-2xl opacity-80 max-w-[630px]">
          Discover rare collectibles, luxury goods, and vintage treasures in our
          curated auctions
        </p>
        <button className="btn bg-white text-black text-xl rounded-4xl p-6 w-max">
          Explore Auctions
        </button>
      </div>
    </div>
  );
};

export default Hero;
