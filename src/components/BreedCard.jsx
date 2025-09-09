import React from "react";

const BreedCard = ({ name, description, lifespan, weight, hypoallergenic }) => {
  return (
  <div className="backdrop-blur-md bg-white/40 rounded-xl shadow-lg p-6 m-4 w-full max-w-md border border-white/30 transition-transform hover:scale-105 hover:shadow-2xl">
      <h2 className="text-xl font-bold mb-2 text-blue-700">{name}</h2>
      <p className="mb-2 text-gray-700">{description || "No description available."}</p>
      <div className="mb-1 text-sm text-gray-600">
        <span className="font-semibold">Lifespan:</span> {lifespan || "Unknown"}
      </div>
      <div className="mb-1 text-sm text-gray-600">
        <span className="font-semibold">Weight:</span> {weight || "Unknown"}
      </div>
      <div className="mb-1 text-sm text-gray-600">
        <span className="font-semibold">Hypoallergenic:</span> {hypoallergenic ? "Yes" : "No"}
      </div>
    </div>
  );
};

export default BreedCard;
