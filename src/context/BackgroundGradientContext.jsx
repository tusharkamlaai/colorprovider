"use client";

import { gradients } from "@/app/data/BackgroundGradient/gradients";
import { Geometric } from "@/app/data/BackgroundGradient/Geometric";
import { Effects } from "@/app/data/BackgroundGradient/Effects";
import { createContext, useContext, useEffect, useState } from "react";
import { decorativeShades } from "@/app/data/BackgroundGradient/decorativeShades";
export const BackgroundGradientContext = createContext(null);

export function AppProvider({ children }) {
  const [gradientSearch, setGradientSearch] = useState("");
  const [geometricSearch, setGeometricSearch] = useState("");
  const [effectsSearch, setEffectsSearch] = useState("");
  const [allSearch, setAllSearch] = useState("");
  const [decorativeShadesSearch, setDecorativeShadesSearch] = useState("");
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(storedFavorites);
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (card) => {
    setFavorites((prev) => {
      const exists = prev.find((item) => item.id === card.id);
      if (exists) {
        return prev.filter((item) => item.id !== card.id);
      } else {
        return [...prev, card];
      }
    });
  };

  const isFavorite = (id) => favorites.some((item) => item.id === id);


  const allColors = [
    ...gradients,
    ...Effects,
    ...decorativeShades,
    // ...Geometric
  ];


  const handleAllSearchChange = (event) => {
    setAllSearch(event.target.value);
  };

  const handleDecorativeShadesSearchChange = (event) => {
    setDecorativeShadesSearch(event.target.value);
  };

  const handleGradientSearchChange = (event) => {
    setGradientSearch(event.target.value);
  };

  const handleGeomatricSearchChange = (event) => {
    setGeometricSearch(event.target.value);
  };

  const handleEffectsSearchChange = (event) => {
    setEffectsSearch(event.target.value);
  };

  const filteredGradients = gradients.filter((item) =>
    item.name.toLowerCase().includes(gradientSearch.toLowerCase())
  );

  const filterGeometrics = Geometric.filter((item) =>
    item.name.toLowerCase().includes(geometricSearch.toLowerCase())
  );

  const filterEffects = Effects.filter((item) =>
    item.name.toLowerCase().includes(effectsSearch.toLowerCase())
  );

  const filterAll = allColors.filter((item) =>
    item?.name?.toLowerCase().includes(allSearch.toLowerCase())
  );

  const filterDecorativeShades = decorativeShades.filter((item) =>
    item?.name?.toLowerCase().includes(decorativeShadesSearch.toLowerCase())
  );

  return (
    <BackgroundGradientContext.Provider
      value={{
        handleGradientSearchChange,
        gradientSearch,
        filteredGradients,
        allColors,
        filterGeometrics,
        handleGeomatricSearchChange,
        geometricSearch,
        effectsSearch,
        handleEffectsSearchChange,
        filterEffects,
        filterAll,
        allSearch,
        handleAllSearchChange,
        handleDecorativeShadesSearchChange,
        filterDecorativeShades,
        decorativeShadesSearch,
        favorites,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </BackgroundGradientContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(BackgroundGradientContext);
  if (!ctx) throw new Error("useApp must be used within <AppProvider>");
  return ctx;
}
