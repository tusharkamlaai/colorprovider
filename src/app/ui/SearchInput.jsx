"use client";

const SearchInput = ({ handleGradientSearchChange, gradientSearch }) => {
  return (
    <div className="relative w-full max-w-md mx-auto">
      <input
        onChange={handleGradientSearchChange}
        value={gradientSearch}
        type="text"
        placeholder="Search..."
        className="w-full max-w-md px-4 py-3 rounded-lg border-2 border-gray-200 
             focus:border-blue-500 focus:ring-2 focus:ring-blue-200 
             transition-all duration-200 shadow-sm hover:shadow-md 
             focus:outline-none focus:shadow-lg placeholder-gray-400 
             text-gray-700"
      />
    </div>
  );
};

export default SearchInput;
