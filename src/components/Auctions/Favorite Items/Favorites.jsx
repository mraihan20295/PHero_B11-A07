import React from "react";
import { FaRegHeart } from "react-icons/fa";
import FavoriteItem from "./FavoriteItem";

const Favorites = ({ favorites, handleRemoveFromFavorites }) => {
  const bidsAmount = favorites.reduce(
    (total, item) => total + item.currentBidPrice,
    0
  );

  return (
    <div className="self-start p-8 pt-5 bg-white rounded-3xl">
      <div className="pb-4 flex items-center justify-center gap-3 font-medium text-3xl border-b border-[#DCE5F3]">
        <FaRegHeart size={25} /> Favorite Items
      </div>

      {favorites.length === 0 ? (
        <div className="py-12 border-b border-[#DCE5F3] text-center">
          <h3 className="font-medium text-2xl">No favorites yet</h3>
          <p className="mt-6 text-lg opacity-70">
            Click the heart icon on any item to add it to your favorites
          </p>
        </div>
      ) : (
        favorites.map((item) => (
          <FavoriteItem
            key={item.id}
            item={item}
            handleRemoveFromFavorites={handleRemoveFromFavorites}
          />
        ))
      )}

      <div className="mt-8 flex items-center gap-4 text-2xl">
        <p>Total bids Amount</p>
        <p className="font-medium ml-auto">${bidsAmount.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default Favorites;
