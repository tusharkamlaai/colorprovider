"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Introduction", href: "/" },
  { name: "Background Gradient", href: "/BackgroundGradient" },
  { name: "Colors", href: "/colors" },
  { name: "Color Maker", href: "/colorMaker" },
];

export default function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  // Get the current page name based on the path
  const getCurrentPageName = () => {
    const currentNav = navigation.find((item) => item.href === pathname);
    return currentNav ? currentNav.name : "Dashboard";
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-50 w-64 transform transition-all duration-300 ease-in-out
        lg:relative lg:translate-x-0
        ${isSidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"}
      `}
      >
        <Sidebar />
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0  bg-opacity-40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header with menu button */}
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm z-10">
          <div className="flex items-center justify-between p-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <div className="flex-1 lg:ml-4">
              <h1 className="text-xl font-semibold text-slate-800">
                {getCurrentPageName()}
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              {/* Notification bell */}
              <button className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
              </button>

              {/* User avatar */}
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-md">
                <span className="text-white text-sm font-medium">U</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        {/* <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 lg:p-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200/50 p-6">
            {children}
          </div>
        </main> */}

        <main className="flex-1 overflow-x-hidden overflow-y-auto" aria-hidden>
          {" "}
          {children}
        </main>
      </div>
    </div>
  );
}
