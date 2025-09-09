import React from "react";

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="flex justify-center mt-4">
      <input
        type="text"
        className="border border-gray-300 rounded-lg px-4 py-2 w-full max-w-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="Search breeds by name..."
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
