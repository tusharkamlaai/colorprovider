"use client";

import ColorCard from "@/app/ui/ColorCard";
import { useApp } from "@/context/BackgroundGradientContext";

export default function Card() {
  const { filteredGradients } = useApp();
  const counts = filteredGradients.filter((cout)=>cout.name).length

  return (
    <>
   <p className="py-5">Total Gradients:{counts}+</p> 
      <div className="grid lg:grid-cols-4 md:grid-cols-2 xl:grid-cols-4 grid-cols-1 gap-2 place-items-center">
        {filteredGradients.map((items, index) => {
          return (
            <div
              key={index}
              style={{
                background: items.background,
              }}
              className="relative  group lg:w-[290px] lg:h-[290px] w-full h-[290px] rounded-2xl overflow-hidden shadow-sm  "
            >
              <ColorCard
                key={index}
                name={items.name}
                background={items.background}
                backgroundSize={items.backgroundSize}
                backgroundPosition={items.backgroundPosition}
                id={items.id}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}
