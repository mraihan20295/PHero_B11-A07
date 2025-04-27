import React from "react";
import { useState, useEffect } from "react";
import Bid_Item from "./Bid Item/Bid_Item";
import Favorites from "./Favorite Items/Favorites";
import { ToastContainer, toast } from "react-toastify";

const Auctions = () => {
  const notify = () => toast("Item added to favorites");

  const [bids, SetBids] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetch("bid_items.json")
      .then((res) => res.json())
      .then((data) => {
        const updatedBids = data.map((bid) => ({
          ...bid,
          isHeartClicked: false,
        }));
        SetBids(updatedBids);
      });
  }, []);

  const handleAddToFavorites = (bidId) => {
    notify();

    const updatedBids = bids.map((bid) =>
      bid.id === bidId ? { ...bid, isHeartClicked: true } : bid
    );
    SetBids(updatedBids);

    const favoriteItem = updatedBids.find((bid) => bid.id === bidId);
    setFavorites([...favorites, favoriteItem]);
  };

  const handleRemoveFromFavorites = (id) => {
    const updatedBids = bids.map((bid) =>
      bid.id === id ? { ...bid, isHeartClicked: false } : bid
    );
    SetBids(updatedBids);

    setFavorites(favorites.filter((item) => item.id !== id));
  };

  return (
    <div className=" bg-[#ebf0f5] py-28">
      <div className="wrapper">
        <h2 className="font-medium text-3xl">Active Auctions</h2>
        <p className="text-xl mt-5">Discover and bid on extraordinary items</p>

        <div className="mt-8 grid max-xl:grid-cols-1 max-2xl:grid-cols-[2fr_1.3fr] 2xl:grid-cols-[2fr_500px] gap-6">
          <div className=" py-4 rounded-3xl bg-white max-md:px-4">
            <div className="max-md:hidden px-8 py-4 grid grid-cols-5 items-center justify-items-center text-lg">
              <p className="col-span-2 justify-self-start">Items</p>
              <p>Current Bid</p>
              <p>Time Left</p>
              <p>Bid Now</p>
            </div>
            <div className="flex flex-col max-md:gap-6">
              {bids.map((bid) => (
                <Bid_Item
                  key={bid.id}
                  bid={bid}
                  handleAddToFavorites={handleAddToFavorites}
                ></Bid_Item>
              ))}
            </div>
          </div>
          <Favorites
            favorites={favorites}
            handleRemoveFromFavorites={handleRemoveFromFavorites}
          ></Favorites>
        </div>
      </div>
    </div>
  );
};

export default Auctions;
