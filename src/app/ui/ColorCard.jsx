"use client";

import { useApp } from "@/context/BackgroundGradientContext";
import Link from "next/link";
import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function ColorCard({
  style,
  name,
  id,
  backgroundSize,
  backgroundPosition,
  background,
  backgroundImage,
  category,
  hex
}) {
  const { toggleFavorite, isFavorite } = useApp();
  const [copiedId, setCopiedId] = useState(null);
  const handleFavoriteClick = () => {
    toggleFavorite({
      style,
      name,
      id,
      backgroundSize,
      backgroundPosition,
      background,
      backgroundImage,
      category,
    });

    toast.success(
      isFavorite(id) ? "Removed from favorites" : "Added to favorites"
    );
  };

  return (
    <>
      <div>
        <div className="absolute top-3 left-3 z-20 inline-flex items-center justify-center rounded-full bg-black/70 text-white px-3 py-1 text-xs font-medium backdrop-blur transition">
          {name}
        </div>
        <button
          type="button"
          onClick={handleFavoriteClick}
          aria-label="Favorite"
          className={`absolute cursor-pointer right-3 top-3 z-20 inline-flex items-center justify-center rounded-full p-2 shadow backdrop-blur transition ${
            isFavorite(id)
              ? "bg-red-500 text-white"
              : "bg-white/80 hover:bg-white"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill={isFavorite(id) ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 21s-6.716-4.228-9.073-7.276C.81 11.17 1.279 7.86 3.6 6.21a5.01 5.01 0 0 1 6.166.43L12 8.7l2.234-2.06a5.01 5.01 0 0 1 6.166-.43c2.322 1.65 2.79 4.96.673 7.514C18.716 16.772 12 21 12 21z" />
          </svg>
        </button>
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/50 via-black/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <div className="absolute inset-0 z-10 flex items-end justify-center p-4 opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto">
          <div className="flex gap-3">
            <button
              onClick={async () => {
                try {
                  const cssLines = [];

                  if (
                    backgroundImage &&
                    String(backgroundImage).trim() !== ""
                  ) {
                    cssLines.push(`backgroundImage: ${backgroundImage};`);
                  }
                  if (background && String(background).trim() !== "") {
                    cssLines.push(`background: ${background};`);
                  }
                  if (
                    backgroundSize != null &&
                    String(backgroundSize).trim() !== ""
                  ) {
                    cssLines.push(`backgroundSize: ${backgroundSize};`);
                  }
                  if (
                    backgroundPosition != null &&
                    String(backgroundPosition).trim() !== ""
                  ) {
                    cssLines.push(`backgroundPosition: ${backgroundPosition};`);
                  }

                     if (
                    hex != null &&
                    String(hex).trim() !== "" 
                  ) {
                    cssLines.push(`hex: ${hex};`);
                  }

                  const css = cssLines.join("\n");

                  await navigator.clipboard.writeText(css);
                  toast.success("Code copied to clipboard!");
                  setCopiedId(id);
                  setTimeout(() => setCopiedId(null), 1200);
                } catch (err) {
                }
              }}
              type="button"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium shadow hover:shadow-md active:scale-[0.98] transition"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <rect x="2" y="2" width="13" height="13" rx="2" />
              </svg>
              {copiedId === id ? "Copied!" : "Copy code"}
            </button>

            <Link
              href={{
                pathname: `BackgroundGradient/preview/${id}`,
                query: {
                  style: style,
                  name: name,
                  backgroundSize: backgroundSize,
                  backgroundPosition: backgroundPosition,
                  background: background,
                  backgroundImage: backgroundImage,
                  category: category,
                  hex:hex
                },
              }}
              className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium shadow hover:shadow-md active:scale-[0.98] transition"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              Preview
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
