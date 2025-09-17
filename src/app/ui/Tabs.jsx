"use client";

import { useState, useEffect } from "react";

export default function Tabs({
  tabs = [],
  initial,
  className = "",
  mobileBreakpoint = 768,
  onChange,
}) {
  const defaultId = initial ?? (tabs[0]?.id ?? "");
  const [active, setActive] = useState(() => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("activeTab") || defaultId;
  }
  return defaultId;
});

  const [isMobile, setIsMobile] = useState(false);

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
    <div className={className}>
      {/* Tabs header */}
      <div className="relative mb-2 flex justify-center">
        {isMobile ? (
          // Mobile: select
          <div className="w-full max-w-xs">
            <div className="relative">
              <select
                value={active}
                onChange={(e) => handleSetActive(e.target.value)}
                className="w-full appearance-none rounded-2xl "
                style={{
                  background: "",
                  color: "white",
                }}
              >
                {tabs.map((t) => (
                  <option className="text-black" key={t.id} value={t.id}>
                    {`${t.icon ?? ""} ${t.label}`}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 rounded-2xl">
                <svg
                  className="h-4 w-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>
          </div>
        ) : (
          // Desktop: pill buttons
          <>
            <div className="inline-flex rounded-2xl bg-slate-100/70 p-2 backdrop-blur-md">
              {tabs.map((t) => {
                const isActive = active === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => handleSetActive(t.id)}
                    className={`relative cursor-pointer flex items-center rounded-xl px-5 py-3 text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "text-white shadow-lg"
                        : "text-slate-600 hover:text-slate-800"
                    }`}
                    style={{
                      background: isActive
                        ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                        : "transparent",
                    }}
                  >
                    {t.icon ? <span className="mr-2 text-base">{t.icon}</span> : null}
                    {t.label}
                    {isActive && (
                      <div className="absolute -bottom-2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 rounded-sm bg-indigo-600"></div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Decorative blobs */}
            <div className="absolute -left-10 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-gradient-to-r from-purple-400/20 to-pink-400/20 blur-xl"></div>
            <div className="absolute -right-10 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-400/20 to-cyan-400/20 blur-xl"></div>
          </>
        )}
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
  );
}
