"use client";

import { useState } from "react";
import { colors } from "../data/ColorData/ColorData";
import ColorCard from "../ui/ColorCard";
import Tabs from "../ui/Tabs";

const CATEGORIES = [
  { id: "All", dot: "bg-yellow-100" },
  { id: "Beige", dot: "bg-yellow-100" },
  { id: "Black", dot: "bg-black" },
  { id: "Blue", dot: "bg-blue-600" },
  { id: "Brown", dot: "bg-yellow-900" },
  { id: "Green", dot: "bg-green-600" },
  { id: "Grey", dot: "bg-gray-500" },
  { id: "Maroon", dot: "bg-red-900" },
  { id: "Mint", dot: "bg-green-200" },
  { id: "Navy", dot: "bg-blue-900" },
  { id: "Orange", dot: "bg-orange-500" },
  { id: "Peach", dot: "bg-orange-200" },
  { id: "Pink", dot: "bg-pink-400" },
  { id: "Purple", dot: "bg-purple-600" },
  { id: "Red", dot: "bg-red-600" },
  { id: "Sage", dot: "bg-green-300" },
  { id: "Teal", dot: "bg-teal-500" },
  { id: "White", dot: "bg-white border" },
  { id: "Yellow", dot: "bg-yellow-400" },
];

export default function page() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const counts = colors.filter((count) => count.name).length;

  const filterdData = colors.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.family === selectedCategory;
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <>
      <div className="flex flex-wrap gap-3 px-10 pt-5">
        <Tabs
          CATEGORIES={CATEGORIES}
          setSelectedCategory={setSelectedCategory}
          selectedCategory={selectedCategory}
        />
        {/* {CATEGORIES.map((items, index) => {
          return (
            <button
              key={index}
              onClick={() => setSelectedCategory(items.label)}
              className={`inline-flex cursor-pointer items-center gap-2 font-medium px-4 py-2 rounded-full transition-colors duration-300 shadow-md
  ${
    selectedCategory === items.label
      ? "bg-blue-500 text-white"
      : "bg-white text-black hover:bg-gray-100"
  }
`}
            >
              <span className={`h-2.5 w-2.5 ${items.dot} rounded-full`}></span>
              <span>{items.label}</span>
            </button>
          );
        })} */}
      </div>

      <div className="relative w-full mt-5 max-w-md mx-auto">
        <input
          onChange={handleInputChange}
          value={searchTerm}
          type="text"
          placeholder="Search..."
          className="w-full max-w-md px-4 py-3 rounded-lg border-2 border-gray-200 
             focus:border-blue-500 focus:ring-2 focus:ring-blue-200 
             transition-all duration-200 shadow-sm hover:shadow-md 
             focus:outline-none focus:shadow-lg placeholder-gray-400 
             text-gray-700"
        />
      </div>

      <p className="py-5 px-10">Total Decoratives:{counts}+</p>
      <div
        className="grid lg:grid-cols-4 md:grid-cols-2 xl:grid-cols-4 grid-cols-1 gap-2 
             justify-center items-center place-items-center  px-3"
      >
        {filterdData.map((items, index) => {
          return (
            <div
              key={index}
              style={{
                background: items.hex,
              }}
              className="relative  group lg:w-[290px] lg:h-[290px] w-full h-[290px] rounded-2xl overflow-hidden shadow-sm  "
            >
              <ColorCard
                key={index}
                label={items.label}
                hex={items.hex}
                id={items.id}
                name={items.name}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}

// "use client";

// import { useState } from "react";
// import { colors } from "../data/ColorData/ColorData";
// import ColorCard from "../ui/ColorCard";

// const CATEGORIES = [
//   { label: "All", dot: "bg-yellow-100" },
//   { label: "Beige", dot: "bg-yellow-100" },
//   { label: "Black", dot: "bg-black" },
//   { label: "Blue", dot: "bg-blue-600" },
//   { label: "Brown", dot: "bg-yellow-900" },
//   { label: "Green", dot: "bg-green-600" },
//   { label: "Grey", dot: "bg-gray-500" },
//   { label: "Maroon", dot: "bg-red-900" },
//   { label: "Mint", dot: "bg-green-200" },
//   { label: "Navy", dot: "bg-blue-900" },
//   { label: "Orange", dot: "bg-orange-500" },
//   { label: "Peach", dot: "bg-orange-200" },
//   { label: "Pink", dot: "bg-pink-400" },
//   { label: "Purple", dot: "bg-purple-600" },
//   { label: "Red", dot: "bg-red-600" },
//   { label: "Sage", dot: "bg-green-300" },
//   { label: "Teal", dot: "bg-teal-500" },
//   { label: "White", dot: "bg-white border" },
//   { label: "Yellow", dot: "bg-yellow-400" },
// ];

// export default function page() {
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [searchTerm, setSearchTerm] = useState("");

//   const counts = colors.filter((count) => count.name).length;

//   const filterdData = colors.filter((item) => {
//     const matchesCategory =
//       selectedCategory === "All" || item.family === selectedCategory;
//     const matchesSearch = item.name
//       .toLowerCase()
//       .includes(searchTerm.toLowerCase());
//     return matchesCategory && matchesSearch;
//   });

//   const handleInputChange = (e) => {
//     setSearchTerm(e.target.value);
//   };

//   return (
//     <>
//       <div className="flex flex-wrap gap-3 px-10 pt-5">
//         {CATEGORIES.map((items, index) => {
//           return (
//             <button
//               key={index}
//               onClick={() => setSelectedCategory(items.label)}
//               className={`inline-flex cursor-pointer items-center gap-2 font-medium px-4 py-2 rounded-full transition-colors duration-300 shadow-md
//   ${
//     selectedCategory === items.label
//       ? "bg-blue-500 text-white"
//       : "bg-white text-black hover:bg-gray-100"
//   }
// `}
//             >
//               <span className={`h-2.5 w-2.5 ${items.dot} rounded-full`}></span>
//               <span>{items.label}</span>
//             </button>
//           );
//         })}
//       </div>

//       <div className="relative w-full mt-5 max-w-md mx-auto">
//         <input
//           onChange={handleInputChange}
//           value={searchTerm}
//           type="text"
//           placeholder="Search..."
//           className="w-full max-w-md px-4 py-3 rounded-lg border-2 border-gray-200
//              focus:border-blue-500 focus:ring-2 focus:ring-blue-200
//              transition-all duration-200 shadow-sm hover:shadow-md
//              focus:outline-none focus:shadow-lg placeholder-gray-400
//              text-gray-700"
//         />
//       </div>

//       <p className="py-5 px-10">Total Decoratives:{counts}+</p>
//       <div
//         className="grid lg:grid-cols-4 md:grid-cols-2 xl:grid-cols-4 grid-cols-1 gap-2
//              justify-center items-center place-items-center  px-3"
//       >
//         {filterdData.map((items, index) => {
//           return (
//             <div
//               key={index}
//               style={{
//                 background: items.hex,
//               }}
//               className="relative  group lg:w-[290px] lg:h-[290px] w-full h-[290px] rounded-2xl overflow-hidden shadow-sm  "
//             >
//               <ColorCard
//                 key={index}
//                 label={items.label}
//                 hex={items.hex}
//                 id={items.id}
//                 name={items.name}
//               />
//             </div>
//           );
//         })}
//       </div>
//     </>
//   );
// }
