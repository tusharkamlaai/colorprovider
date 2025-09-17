"use client";

import ColorCard from "@/app/ui/ColorCard";
import { useApp } from "@/context/BackgroundGradientContext";

export default function GeometricCard() {
  const { filterGeometrics } = useApp();
  const counts = filterGeometrics.filter((cout) => cout.name).length;

  return (
    <>
      <p className="py-5">Total Geomatrics:{counts}+</p>
      <div className="grid lg:grid-cols-4 md:grid-cols-2 xl:grid-cols-4 grid-cols-1 gap-2 place-items-center">
        {filterGeometrics.map((items, index) => {
          return (
            <div
              key={index}
              style={{
                backgroundImage: items?.backgroundImage,
                backgroundSize: items?.backgroundSize,
                backgroundPosition: items?.backgroundPosition,
                backgroundColor: items?.background,
              }}
              className="relative  group lg:w-[290px] lg:h-[290px] w-full h-[290px] rounded-2xl overflow-hidden shadow-sm "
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
