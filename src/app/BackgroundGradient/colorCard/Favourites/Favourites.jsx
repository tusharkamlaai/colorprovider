"use client";

import ColorCard from "@/app/ui/ColorCard";
import { useApp } from "@/context/BackgroundGradientContext";
import { useState } from "react";

export default function Favourites() {
  const { favorites } = useApp();
  const [fevFilter, setFevFilter] = useState("");

  const FevhandleSearchChange = (event) => {
    setFevFilter(event.target.value);
  };

  const filterFavorites = favorites.filter((item) =>
    item?.name?.toLowerCase().includes(fevFilter.toLowerCase())
  );

  const counts = filterFavorites.filter((count) => count.name).length;
  console.log(filterFavorites, "///");

  let cssF = filterFavorites.category;

  return (
    <>
      <div className="relative w-full max-w-md mx-auto">
        <input
          onChange={FevhandleSearchChange}
          value={fevFilter}
          type="text"
          placeholder="Search..."
          className="w-full max-w-md px-4 py-3 rounded-lg border-2 border-gray-200 
             focus:border-blue-500 focus:ring-2 focus:ring-blue-200 
             transition-all duration-200 shadow-sm hover:shadow-md 
             focus:outline-none focus:shadow-lg placeholder-gray-400 
             text-gray-700"
        />
      </div>
      <p className="py-5">Total Decoratives:{counts}+</p>

      <div className="grid lg:grid-cols-4 md:grid-cols-2 xl:grid-cols-4 grid-cols-1 gap-2 place-items-center">
        {filterFavorites.map((items, index) => {
          return (
            <div
              key={index}
              style={{
                backgroundImage: items.backgroundImage,
                backgroundSize: items.backgroundSize,
                backgroundPosition: items.backgroundPosition,
                // backgroundColor: items.background,
                // background: items.background,
                ...(items.category
                  ? { backgroundColor: items.background }
                  : { background: items.background }),
              }}
              className="relative  group lg:w-[290px] lg:h-[290px] w-full h-[290px] rounded-2xl overflow-hidden shadow-sm  "
            >
              <ColorCard
                key={index}
                name={items.name}
                backgroundImage={items.backgroundImage}
                backgroundSize={items.backgroundSize}
                backgroundPosition={items.backgroundPosition}
                background={items.background}
                category={items.category}
                id={items.id}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}
