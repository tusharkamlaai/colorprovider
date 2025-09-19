"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BackgroundGradient } from "../icons/BackgroundGradient";
import { Introduction } from "../icons/Introduction";

const navigation = [
  { name: "Introduction", href: "/", icon: Introduction},
  { name: "Background Gradient", href: "/BackgroundGradient", icon: BackgroundGradient},
  { name: "Colors", href: "/colors", icon: BackgroundGradient},
  { name: "Color Maker", href: "/colorMaker", icon: BackgroundGradient},

];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full text-white bg-gradient-to-b from-slate-800 to-slate-900">
      {/* Logo */}
      
      <div className="flex items-center justify-center h-16 px-4 bg-slate-900 border-b border-slate-700">
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          MyApp
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`
                flex items-center px-4 py-3 rounded-xl transition-all duration-200 group
                ${
                  isActive
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white text-[15px] shadow-lg shadow-blue-500/25"
                    : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
                }
              `}
            >
              <span className="mr-3 text-lg transition-transform duration-200 group-hover:scale-110">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
              {isActive && (
                <span className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse"></span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700 bg-slate-800/50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-sm">U</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">User Name</p>
            <p className="text-sm text-slate-400 truncate">user@example.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}