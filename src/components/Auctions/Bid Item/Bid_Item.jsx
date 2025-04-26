import React from "react";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";

const Bid_Item = ({ bid, handleAddToFavorites }) => {
  return (
    <div className="px-8 py-4 grid grid-cols-5 items-center justify-items-center border-t border-t-[#DCE5F3] hover:bg-[#DCE5F3] transition-all duration-200">
      <div className="flex gap-6 items-center col-span-2 justify-self-start">
        <img
          className="min-w-24 w-24 h-24 object-cover rounded-xl"
          src={bid.image}
          alt=""
        />
        <h3>{bid.title}</h3>
      </div>
      <p>${bid.currentBidPrice.toLocaleString()}</p>
      <p>{bid.timeLeft} Days left</p>
      <button
        onClick={() => handleAddToFavorites(bid.id)}
        className="cursor-pointer btn-heart"
        disabled={bid.isHeartClicked}
      >
        {bid.isHeartClicked ? (
          <FaHeart className="cursor-not-allowed" color="red" size={25} />
        ) : (
          <FaRegHeart size={25} />
        )}
      </button>
    </div>
  );
};

export default Bid_Item;
