import React from "react";
import { MdOutlineClose } from "react-icons/md";

const FavoriteItem = ({ item, handleRemoveFromFavorites }) => {
  return (
    <div className="flex gap-6 py-4 border-b border-[#DCE5F3]">
      <img
        className="min-w-24 w-24 h-24 object-cover rounded-2xl"
        src={item.image}
        alt=""
      />
      <div>
        <h4>{item.title}</h4>
        <div className="flex gap-6">
          <p>${item.currentBidPrice.toLocaleString()}</p>
          <p>Bids: {item.bidsCount}</p>
        </div>
      </div>
      <button
        onClick={() => handleRemoveFromFavorites(item.id)}
        className="ml-auto self-center hover:bg-[#DCE5F3] transition-all p-3 cursor-pointer duration-200 rounded-full"
      >
        <MdOutlineClose size={25} />
      </button>
    </div>
  );
};

export default FavoriteItem;
