"use client";

import { useState, useEffect } from "react";

export default function Tabs({
  tabs = [],
  initial,
  className = "",
  mobileBreakpoint = 768,
  onChange,
  CATEGORIES,
  setSelectedCategory,
  selectedCategory,
}) {
  const defaultId = initial ?? tabs[0]?.id ?? "";
  const [active, setActive] = useState(defaultId);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("activeTab");
      if (saved && tabs.some((tab) => tab.id === saved)) {
        setActive(saved);
      }
    }
  }, [tabs]);

  const handleSetActive = (id) => {
    setActive(id);
    if (typeof window !== "undefined") {
      localStorage.setItem("activeTab", id);
    }
  };

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < mobileBreakpoint);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [mobileBreakpoint]);

  useEffect(() => {
    onChange?.(active);
  }, [active, onChange]);


  return (
    <>
      <div className={className}>
        <div className="relative mb-2 flex justify-center gap-5">
          <>
            <div className="flex flex-wrap gap-3  pt-5">
              {CATEGORIES
                ? CATEGORIES.map((items, index) => {
                    return (
                      <button
                        key={index}
                        // value={active}
                        onClick={() => setSelectedCategory(items.id)}
                        className={`inline-flex cursor-pointer items-center gap-2 font-medium px-4 py-2 rounded-full transition-colors duration-300 shadow-md
  ${
    selectedCategory === items.id
      ? "bg-blue-500 text-white"
      : "bg-white text-black hover:bg-gray-100"
  }
`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`h-2.5 w-2.5 ${items.dot} rounded-full`}
                          ></span>
                          <span>{items.id}</span>
                        </div>
                      </button>
                    );
                  })
                : tabs.map((items, index) => {
                    const isActive = active === items.id;
                    return (
                      <button
                        key={index}
                        value={active}
                        onClick={() => handleSetActive(items.id)}
                        className={`inline-flex cursor-pointer items-center gap-2 font-medium px-3 py-2 rounded-full transition-colors duration-300 shadow-md
  ${
    isActive
      ? "bg-blue-500 text-white"
      : "bg-white text-black hover:bg-gray-100"
  }
`}
                      >
                        <div className="flex items-center">
                          <span className="mr-2 text-base">{items.icon}</span>
                          <span>{items.label}</span>
                        </div>
                      </button>
                    );
                  })}
            </div>

            {/* Decorative blobs */}
            <div className="absolute -left-10 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-gradient-to-r from-purple-400/20 to-pink-400/20 blur-xl"></div>
            <div className="absolute -right-10 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-400/20 to-cyan-400/20 blur-xl"></div>
          </>
        </div>

        {/* Content surface */}
        <div className="relative overflow-hidden rounded-2xl">
          <div
            className="absolute inset-0 -z-10 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, rgba(99, 102, 241, 0.4) 0%, transparent 40%),
                              radial-gradient(circle at 75% 75%, rgba(236, 72, 153, 0.4) 0%, transparent 40%)`,
              backgroundSize: "40% 40%, 30% 30%",
              backgroundPosition: "10% 10%, 90% 90%",
              backgroundRepeat: "no-repeat",
            }}
          />
          <div>
            {tabs.map((t) => {
              const isActive = active === t.id;
              return (
                <div key={t.id} hidden={!isActive}>
                  {typeof t.content === "function" ? t.content() : t.content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
