import React from "react";

const BreedCard = ({ name, description, lifespan, weight, hypoallergenic }) => {
  return (
    <div className="bg-gray-800 bg-opacity-80 rounded-xl shadow-lg p-6 m-4 w-full max-w-md border border-gray-700 transition-transform hover:scale-105 hover:shadow-2xl">
      <h2 className="text-xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">{name}</h2>
      <p className="mb-2 text-gray-200">{description || "No description available."}</p>
      <div className="mb-1 text-sm text-gray-300">
        <span className="font-semibold">Lifespan:</span> {lifespan || "Unknown"}
      </div>
      <div className="mb-1 text-sm text-gray-300">
        <span className="font-semibold">Weight:</span> {weight || "Unknown"}
      </div>
      <div className="mb-1 text-sm text-gray-300">
        <span className="font-semibold">Hypoallergenic:</span> {hypoallergenic ? "Yes" : "No"}
      </div>
    </div>
  );
};

export default BreedCard;
