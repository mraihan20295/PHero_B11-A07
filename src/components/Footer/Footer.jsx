import React from "react";

const Footer = () => {
  return (
    <div className="py-32 ">
      <div className="wrapper flex flex-col gap-7 justify-center items-center text-center">
        <a href="#" className="text-xl">
          Auction<span className="font-bold text-[#ffd336]">Gallery</span>
        </a>
        <div className="flex gap-2 -mt-5">
          <span>Bid.</span>
          <span>Win.</span>
          <span>Won.</span>
        </div>

        <ul className="grid gap-4 min-[500px]:gap-8 min-[500px]:grid-flow-col">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">Auctions</a>
          </li>
          <li>
            <a href="#">Categories</a>
          </li>
          <li>
            <a href="#">How it works</a>
          </li>
        </ul>
        <p>&copy; 2025 AuctionHub. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
