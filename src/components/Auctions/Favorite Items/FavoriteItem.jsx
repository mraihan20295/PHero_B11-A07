import React from "react";
import { MdOutlineClose } from "react-icons/md";
import { toast } from "react-toastify";

const FavoriteItem = ({ item, handleRemoveFromFavorites }) => {
  const notify = () => toast("Item removed from favorites");

  return (
    <div className="flex max-[500px]:flex-col gap-6 py-4 border-b border-[#DCE5F3] max-[500px]:items-center max-[500px]:text-center">
      <img
        className="min-w-24 w-24 h-24 object-cover rounded-2xl"
        src={item.image}
        alt=""
      />
      <div>
        <h4>{item.title}</h4>
        <div className="mt-4 flex gap-6 max-[500px]:flex-col max-[500px]:items-center max-[500px]:gap-2">
          <p>${item.currentBidPrice.toLocaleString()}</p>
          <div className="badge badge-soft badge-info">
            Bids: {item.bidsCount}
          </div>
        </div>
      </div>
      <button
        onClick={() => {
          handleRemoveFromFavorites(item.id);
          notify();
        }}
        className="min-[500px]:ml-auto self-center hover:bg-[#ffc2c2] transition-all p-3 cursor-pointer duration-200 rounded-full"
      >
        <MdOutlineClose size={25} />
      </button>
    </div>
  );
};

export default FavoriteItem;
