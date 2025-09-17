"use client";

import ColorCard from "@/app/ui/ColorCard";
import { useApp } from "@/context/BackgroundGradientContext";

export default function Card() {
  const { filterAll } = useApp();

  let counts = filterAll.filter((coute) => coute.name).length;

  return (
    <>
      <p className="py-5">Totall Patterns:{counts}+</p>

      <div className="grid lg:grid-cols-4 md:grid-cols-2 xl:grid-cols-4 grid-cols-1 gap-2 place-items-center">
        {filterAll.map((items, index) => {
          return (
            <div
              key={index}
              className="relative  group lg:w-[290px] lg:h-[290px] w-full h-[290px] rounded-2xl overflow-hidden shadow-sm"
              style={{
                backgroundImage: items?.backgroundImage,
                backgroundSize: items?.backgroundSize,
                backgroundPosition: items?.backgroundPosition,
                background: items?.background,
              }}
            >
              <ColorCard
                key={index}
                name={items.name}
                background={items.background}
                backgroundSize={items.backgroundSize}
                backgroundPosition={items.backgroundPosition}
                backgroundImage={items.backgroundImage}
                id={items.id}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}
