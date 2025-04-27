import React from "react";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";

const Bid_Item = ({ bid, handleAddToFavorites }) => {
  return (
    <>
      <div className="max-md:hidden px-8 py-4 grid grid-cols-5 items-center justify-items-center border-t border-t-[#DCE5F3] hover:bg-[#DCE5F3] transition-all duration-200">
        <div className="flex gap-6 items-center col-span-2 justify-self-start">
          <img
            className="min-w-24 w-24 h-24 object-cover rounded-xl"
            src={bid.image}
            alt=""
          />
          <h3>{bid.title}</h3>
        </div>
        <p>${bid.currentBidPrice.toLocaleString()}</p>
        <div className="badge badge-soft badge-info">
          {bid.timeLeft} Days left
        </div>
        <button
          onClick={() => {
            handleAddToFavorites(bid.id);
          }}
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

      {/* Mobile Version */}
      <div className="md:hidden card bg-base-100 w-full shadow-sm hover:shadow-lg">
        <figure>
          <img src={bid.image} alt="" />
        </figure>
        <div className="flex flex-col gap-2 p-8 ">
          <h2 className="card-title">{bid.title}</h2>
          <p>{bid.description}</p>
          <div className="flex w-full max-[425px]:gap-3 min-[426px]:gap-8 items-center mt-3">
            <p>${bid.currentBidPrice.toLocaleString()}</p>
            <div className="badge badge-soft badge-info">
              {bid.timeLeft} Days left
            </div>
            <button
              onClick={() => handleAddToFavorites(bid.id)}
              className="ml-auto cursor-pointer btn-heart"
              disabled={bid.isHeartClicked}
            >
              {bid.isHeartClicked ? (
                <FaHeart className="cursor-not-allowed" color="red" size={25} />
              ) : (
                <FaRegHeart size={25} />
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Bid_Item;
