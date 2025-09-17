"use client";

import Tabs from "@/app/ui/Tabs";
import { useApp } from "@/context/BackgroundGradientContext";
import SearchInput from "@/app/ui/SearchInput";

import ColorCard from "@/app/BackgroundGradient/colorCard/GradientCard/ColorCard";
import GeometricCard from "@/app/BackgroundGradient/colorCard/GeometricCard/page";
import Decorative from "@/app/BackgroundGradient/colorCard/DecorativeCard/page";
import EffectsCard from "@/app/BackgroundGradient/colorCard/EffectsCard/page";
import AllColors from "@/app/BackgroundGradient/colorCard/AllColors/page";
import Favourites from "@/app/BackgroundGradient/colorCard/Favourites/Favourites";

export default function PatternTabs() {
  const {
    handleGradientSearchChange,
    gradientSearch,
    geometricSearch,
    handleGeomatricSearchChange,
    allSearch,
    handleAllSearchChange,
    handleDecorativeShadesSearchChange,
    decorativeShadesSearch,
    effectsSearch,
    handleEffectsSearchChange,
    filterEffects,
  } = useApp();

  const tabs = [
    {
      id: "all",
      label: "All Patterns",
      icon: "🔄",
      content: () => (
        <div>
          <div className="my-2">
            <SearchInput
              handleGradientSearchChange={handleAllSearchChange}
              gradientSearch={allSearch}
            />
          </div>
          <div className="mt-5">
            <AllColors />
          </div>
        </div>
      ),
    },
    {
      id: "gradients",
      label: "Gradients",
      icon: "🌈",
      content: () => (
        <div>
          <div className="my-2">
            <SearchInput
              handleGradientSearchChange={handleGradientSearchChange}
              gradientSearch={gradientSearch}
            />
          </div>
          <div className="mt-5">
            <ColorCard />
          </div>
        </div>
      ),
    },
    {
      id: "geometric",
      label: "Geometric",
      icon: "🔷",
      content: () => (
        <div>
          <div className="my-2">
            <SearchInput
              handleGradientSearchChange={handleGeomatricSearchChange}
              gradientSearch={geometricSearch}
            />
          </div>
          <div className="mt-5">
            <GeometricCard />
          </div>
        </div>
      ),
    },
    {
      id: "decorative",
      label: "Decorative",
      icon: "✨",
      content: () => (
        <div>
          <div className="my-2">
            <SearchInput
              handleGradientSearchChange={handleDecorativeShadesSearchChange}
              gradientSearch={decorativeShadesSearch}
            />
          </div>
          <div className="mt-5">
            <Decorative />
          </div>
        </div>
      ),
    },
    {
      id: "effects",
      label: "Effects",
      icon: "🌟",
      content: () => (
        <div>
          <div className="my-2">
            <SearchInput
              handleGradientSearchChange={handleEffectsSearchChange}
              gradientSearch={effectsSearch}
            />
          </div>
          <div className="mt-5">
            <EffectsCard />
          </div>
        </div>
      ),
    },
    {
      id: "favourites",
      label: "Favourites",
      icon: "❤️",
      content: <div className="mt-5">
        <Favourites/>
      </div>,
    },
  ];

  return (
    <div className="flex w-full flex-col items-center justify-center px-4 py-8">
      <div className="w-full">
        <Tabs tabs={tabs} initial="all" />
      </div>
    </div>
  );
}
