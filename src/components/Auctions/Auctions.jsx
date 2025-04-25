import React from "react";
import { useState, useEffect } from "react";
import Bid_Item from "./Bid Item/Bid_Item";

const Auctions = () => {
  const [bids, SetBids] = useState([]);

  useEffect(() => {
    fetch("bid_items.json")
      .then((res) => res.json())
      .then((data) => SetBids(data));
  }, []);

  return (
    <div className="min-h-[700px] bg-[#ebf0f5] py-28">
      <div className="wrapper">
        <h2 className="font-medium text-3xl">Active Auctions</h2>
        <p className="text-xl mt-5">Discover and bid on extraordinary items</p>

        <div className="mt-8 py-4 rounded-3xl bg-white flex flex-col">
          <div className="px-8 py-4 grid grid-cols-5 items-center justify-items-center">
            <p className="col-span-2 justify-self-start">Items</p>
            <p>Current Bid</p>
            <p>Time Left</p>
            <p>Bid Now</p>
          </div>
          {bids.map((bid) => (
            <Bid_Item key={bid.id} bid={bid}></Bid_Item>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Auctions;
